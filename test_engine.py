"""
Automated QA Verification Script
Memverifikasi hasil komputasi dss_engine.py terhadap expected_reference_outputs
di dalam file AHP-decision-matrix-jatinangor.json.
"""

import numpy as np
from dss_engine import load_jatinangor_dataset, run_dss_pipeline


def verify_against_benchmark():
    dataset = load_jatinangor_dataset()
    expected = dataset["expected_reference_outputs"]

    # Jalankan pipeline default (alpha = 0.5)
    res_05 = run_dss_pipeline(alpha=0.5)

    # 1. Cek Bobot AHP & CR
    diff_ahp = np.max(np.abs(np.array(res_05["ahp"]["weights_ahp"]) - np.array(expected["ahp_weights"])))
    diff_cr = abs(res_05["ahp"]["cr"] - expected["ahp_cr"])

    # 2. Cek Bobot Entropy
    diff_ent = np.max(np.abs(np.array(res_05["entropy"]["weights_entropy"]) - np.array(expected["entropy_weights"])))

    print("=== VALIDASI ENGINE VS BENCHMARK JSON/EXCEL ===")
    print(f"1. Selisih Maks Bobot AHP     : {diff_ahp:.6f} -> {'COCOK 100%' if diff_ahp < 1e-5 else 'CEK RUMUS'}")
    print(f"2. Selisih Consistency Ratio  : {diff_cr:.6f} (CR = {res_05['ahp']['cr']}) -> {'COCOK 100%' if diff_cr < 1e-5 else 'CEK RUMUS'}")
    print(f"3. Selisih Maks Bobot Entropy : {diff_ent:.6f} -> {'COCOK 100%' if diff_ent < 1e-5 else 'CEK RUMUS'}")

    # 3. Cek Peringkat TOPSIS pada alpha = 0.0, 0.5, dan 1.0
    for alpha_val in [0.0, 0.5, 1.0]:
        res = run_dss_pipeline(alpha=alpha_val)
        exp_ranks = expected["topsis_rankings"][f"alpha_{alpha_val}"]
        actual_ranks = res["topsis"]["ranking"]

        max_score_diff = max(
            abs(a["score"] - e["score"]) for a, e in zip(actual_ranks, exp_ranks)
        )
        same_order = all(a["id"] == e["id"] for a, e in zip(actual_ranks, exp_ranks))
        print(
            f"4. TOPSIS (alpha = {alpha_val})       : "
            f"Selisih Skor = {max_score_diff:.6f} | Urutan Desa = {'IDENTIK' if same_order else 'BERBEDA'}"
        )

    print("\n=== PERINGKAT 10 DESA JATINANGOR (DEFAULT alpha = 0.5) ===")
    for row in res_05["topsis"]["ranking"]:
        print(
            f"Rank {row['rank']:2d} | {row['id']:<3} - {row['desa']:<12} | "
            f"D+ = {row['d_plus']:.6f} | D- = {row['d_minus']:.6f} | Ci = {row['score']:.6f}"
        )


if __name__ == "__main__":
    verify_against_benchmark()