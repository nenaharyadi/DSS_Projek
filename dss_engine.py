"""
Core Computation Engine: Hybrid AHP - Entropy - TOPSIS
Terintegrasi langsung dengan dataset resmi: AHP-decision-matrix-jatinangor.json
Role: Person 2 (Backend Developer)
"""

import json
from pathlib import Path
from typing import Any, Dict, List, Optional
import numpy as np


# Tabel Random Index (RI) standar Saaty untuk n = 1..15
SAATY_RI_TABLE: Dict[int, float] = {
    1: 0.00,
    2: 0.00,
    3: 0.58,
    4: 0.90,
    5: 1.12,
    6: 1.24,
    7: 1.32,
    8: 1.41,
    9: 1.45,
    10: 1.49,
    11: 1.51,
    12: 1.48,
    13: 1.56,
    14: 1.57,
    15: 1.59,
}

DEFAULT_JSON_PATH = Path(__file__).parent / "Data" / "AHP-decision-matrix-jatinangor.json"


def load_jatinangor_dataset(json_path: str | Path = DEFAULT_JSON_PATH) -> Dict[str, Any]:
    """
    Membaca file AHP-decision-matrix-jatinangor.json dan mengekstrak komponennya
    agar siap diproses oleh engine AHP-Entropy-TOPSIS.
    """
    path = Path(json_path)
    if not path.exists():
        raise FileNotFoundError(f"File dataset tidak ditemukan di: {path}")

    with open(path, "r", encoding="utf-8") as f:
        raw = json.load(f)

    metadata = raw.get("metadata", {})
    criteria = metadata.get("criteria", [])
    decision_rows = raw.get("decision_matrix", [])
    pairwise_matrix = raw.get("ahp_pairwise_matrix", [])

    alternative_ids = [row["id"] for row in decision_rows]
    alternative_names = [row["desa"] for row in decision_rows]
    decision_matrix = [row["values"] for row in decision_rows]
    criteria_types = [c["type"] for c in criteria]

    return {
        "metadata": metadata,
        "criteria": criteria,
        "criteria_types": criteria_types,
        "alternative_ids": alternative_ids,
        "alternative_names": alternative_names,
        "decision_matrix": decision_matrix,
        "pairwise_matrix": pairwise_matrix,
        "default_alpha": metadata.get("default_alpha", 0.5),
        "expected_reference_outputs": raw.get("expected_reference_outputs", {}),
    }


def calculate_ahp(pairwise_matrix: List[List[float]]) -> Dict[str, Any]:
    """
    Menghitung bobot subjektif AHP (w_AHP) dan menguji konsistensi (CR).
    Syarat konsisten: CR < 0.1.
    """
    A = np.array(pairwise_matrix, dtype=float)
    if A.ndim != 2 or A.shape[0] != A.shape[1]:
        raise ValueError("Matriks perbandingan berpasangan AHP harus berbentuk persegi (n x n).")

    n = A.shape[0]
    if np.any(A <= 0):
        raise ValueError("Seluruh elemen matriks AHP harus bernilai positif (> 0).")

    # 1. Normalisasi kolom
    col_sums = A.sum(axis=0)
    norm_matrix = A / col_sums

    # 2. Vektor prioritas (bobot subjektif AHP)
    w_ahp = norm_matrix.mean(axis=1)

    # 3. Uji konsistensi (lambda_max, CI, CR)
    weighted_sum = A @ w_ahp
    lambda_max = float(np.mean(weighted_sum / w_ahp))
    ci = float((lambda_max - n) / (n - 1)) if n > 1 else 0.0
    ri = SAATY_RI_TABLE.get(n, 1.49)
    cr = float(ci / ri) if ri > 0 else 0.0
    is_consistent = bool(cr < 0.1)

    return {
        "weights_ahp": np.round(w_ahp, 6).tolist(),
        "column_sums": np.round(col_sums, 6).tolist(),
        "normalized_matrix": np.round(norm_matrix, 6).tolist(),
        "weighted_sum": np.round(weighted_sum, 6).tolist(),
        "lambda_max": round(lambda_max, 6),
        "ci": round(ci, 6),
        "ri": ri,
        "cr": round(cr, 6),
        "is_consistent": is_consistent,
        "status_message": (
            f"Konsisten (CR = {cr:.6f} < 0.1)"
            if is_consistent
            else f"Tidak Konsisten (CR = {cr:.6f} >= 0.1). Harap revisi matriks Saaty."
        ),
    }


def calculate_entropy(decision_matrix: List[List[float]]) -> Dict[str, Any]:
    """
    Menghitung bobot objektif Shannon Entropy (w_Entropy) dari matriks keputusan (m x n).
    """
    X = np.array(decision_matrix, dtype=float)
    if X.ndim != 2:
        raise ValueError("Matriks keputusan harus berbentuk 2D (m alternatif x n kriteria).")

    m, n = X.shape
    if m < 2:
        raise ValueError("Minimal diperlukan 2 alternatif untuk perhitungan Entropy.")
    if np.any(X < 0):
        raise ValueError("Nilai pada matriks keputusan tidak boleh negatif.")

    # 1. Normalisasi proporsi p_ij
    col_sums = X.sum(axis=0)
    if np.any(col_sums == 0):
        raise ValueError("Terdapat kolom kriteria dengan jumlah total 0.")
    P = X / col_sums

    # 2. Nilai entropi e_j (menangani p_ij == 0 dengan 0 * ln(0) = 0)
    k = 1.0 / np.log(m)
    with np.errstate(divide="ignore", invalid="ignore"):
        p_ln_p = np.where(P > 0, P * np.log(P), 0.0)
    e_j = -k * p_ln_p.sum(axis=0)

    # 3. Derajat divergensi d_j dan bobot objektif w_Entropy
    d_j = 1.0 - e_j
    total_d = d_j.sum()
    w_entropy = (np.ones(n) / n) if total_d == 0 else (d_j / total_d)

    return {
        "column_sums": np.round(col_sums, 6).tolist(),
        "entropy_values": np.round(e_j, 6).tolist(),
        "divergence_values": np.round(d_j, 6).tolist(),
        "weights_entropy": np.round(w_entropy, 6).tolist(),
    }


def calculate_hybrid_weights(
    weights_ahp: List[float],
    weights_entropy: List[float],
    alpha: float = 0.5,
) -> List[float]:
    """
    Menggabungkan bobot AHP dan Entropy menggunakan parameter penyeimbang alpha [0, 1]:
    w_j = alpha * w_AHP_j + (1 - alpha) * w_Entropy_j
    """
    if not (0.0 <= alpha <= 1.0):
        raise ValueError("Parameter alpha harus berada dalam rentang [0, 1].")

    w_a = np.array(weights_ahp, dtype=float)
    w_e = np.array(weights_entropy, dtype=float)
    if w_a.shape != w_e.shape:
        raise ValueError("Dimensi bobot AHP dan bobot Entropy harus sama.")

    w_hybrid = alpha * w_a + (1.0 - alpha) * w_e
    w_hybrid = w_hybrid / w_hybrid.sum()
    return np.round(w_hybrid, 6).tolist()


def calculate_topsis(
    decision_matrix: List[List[float]],
    weights: List[float],
    criteria_types: List[str],
    alternative_ids: Optional[List[str]] = None,
    alternative_names: Optional[List[str]] = None,
) -> Dict[str, Any]:
    """
    Menghitung skor kedekatan relatif (Ci) dan pemeringkatan desa menggunakan TOPSIS.
    """
    X = np.array(decision_matrix, dtype=float)
    w = np.array(weights, dtype=float)
    m, n = X.shape

    if len(w) != n or len(criteria_types) != n:
        raise ValueError("Jumlah bobot dan tipe kriteria harus sama dengan jumlah kolom kriteria.")

    if alternative_ids is None:
        alternative_ids = [f"A{i+1}" for i in range(m)]
    if alternative_names is None:
        alternative_names = [f"Desa {i+1}" for i in range(m)]

    # 1. Normalisasi matriks keputusan (Vector Normalization)
    norms = np.sqrt((X ** 2).sum(axis=0))
    if np.any(norms == 0):
        raise ValueError("Terdapat kolom kriteria bernilai nol seluruhnya.")
    R = X / norms

    # 2. Matriks keputusan ternormalisasi terbobot (V = R * w)
    V = R * w

    # 3. Solusi Ideal Positif (A+) dan Solusi Ideal Negatif (A-)
    a_plus = np.zeros(n)
    a_minus = np.zeros(n)

    for j, c_type in enumerate(criteria_types):
        c_clean = c_type.strip().lower()
        if c_clean == "benefit":
            a_plus[j] = np.max(V[:, j])
            a_minus[j] = np.min(V[:, j])
        elif c_clean == "cost":
            a_plus[j] = np.min(V[:, j])
            a_minus[j] = np.max(V[:, j])
        else:
            raise ValueError(f"Tipe kriteria tidak valid pada indeks {j}: '{c_type}'.")

    # 4. Jarak Euclidean ke A+ (D+) dan A- (D-)
    d_plus = np.sqrt(((V - a_plus) ** 2).sum(axis=1))
    d_minus = np.sqrt(((V - a_minus) ** 2).sum(axis=1))

    # 5. Skor kedekatan relatif (Ci)
    denom = d_plus + d_minus
    c_i = np.where(denom > 0, d_minus / denom, 0.0)

    # 6. Susun hasil pemeringkatan (selaras dengan format JSON tim)
    results = []
    for i in range(m):
        results.append({
            "id": alternative_ids[i],
            "desa": alternative_names[i],
            "d_plus": round(float(d_plus[i]), 6),
            "d_minus": round(float(d_minus[i]), 6),
            "score": round(float(c_i[i]), 6),
        })

    ranked = sorted(results, key=lambda item: item["score"], reverse=True)
    for rank_idx, item in enumerate(ranked, start=1):
        item["rank"] = rank_idx

    return {
        "normalized_matrix": np.round(R, 6).tolist(),
        "weighted_matrix": np.round(V, 6).tolist(),
        "ideal_positive": np.round(a_plus, 6).tolist(),
        "ideal_negative": np.round(a_minus, 6).tolist(),
        "ranking": ranked,
        "unsorted_results": results,
    }


def run_dss_pipeline(
    decision_matrix: Optional[List[List[float]]] = None,
    pairwise_matrix: Optional[List[List[float]]] = None,
    alpha: Optional[float] = None,
    criteria_types: Optional[List[str]] = None,
    alternative_ids: Optional[List[str]] = None,
    alternative_names: Optional[List[str]] = None,
    json_path: str | Path = DEFAULT_JSON_PATH,
) -> Dict[str, Any]:
    """
    Pipeline utama AHP -> Entropy -> Hybrid Weight -> TOPSIS.
    Jika parameter tidak diisi, otomatis mengambil nilai default dari AHP-decision-matrix-jatinangor.json.
    """
    dataset = load_jatinangor_dataset(json_path)

    dm = decision_matrix if decision_matrix is not None else dataset["decision_matrix"]
    pm = pairwise_matrix if pairwise_matrix is not None else dataset["pairwise_matrix"]
    used_alpha = alpha if alpha is not None else dataset["default_alpha"]
    c_types = criteria_types if criteria_types is not None else dataset["criteria_types"]
    alt_ids = alternative_ids if alternative_ids is not None else dataset["alternative_ids"]
    alt_names = alternative_names if alternative_names is not None else dataset["alternative_names"]

    ahp_res = calculate_ahp(pm)
    entropy_res = calculate_entropy(dm)
    hybrid_weights = calculate_hybrid_weights(
        weights_ahp=ahp_res["weights_ahp"],
        weights_entropy=entropy_res["weights_entropy"],
        alpha=used_alpha,
    )
    topsis_res = calculate_topsis(
        decision_matrix=dm,
        weights=hybrid_weights,
        criteria_types=c_types,
        alternative_ids=alt_ids,
        alternative_names=alt_names,
    )

    return {
        "alpha": used_alpha,
        "criteria": dataset["criteria"],
        "ahp": ahp_res,
        "entropy": entropy_res,
        "hybrid_weights": hybrid_weights,
        "topsis": topsis_res,
    }