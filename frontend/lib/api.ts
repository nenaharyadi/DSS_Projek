import type {
  Alternative,
  Criterion,
  CriterionType,
  MatrixValues,
} from "@/components/data/types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/* ---------- Tipe respons backend ---------- */

export interface RankingResult {
  id: string; desa: string; d_plus: number; d_minus: number; score: number; rank: number;
}
export interface AhpResult {
  weights_ahp: number[];
  column_sums: number[];
  normalized_matrix: number[][];
  weighted_sum: number[];
  lambda_max: number;
  ci: number;
  ri: number;
  cr: number;
  is_consistent: boolean;
  status_message: string;
}
export interface EntropyResult {
  column_sums: number[];
  entropy_values: number[];
  divergence_values: number[];
  weights_entropy: number[];
}
export interface TopsisResult {
  normalized_matrix: number[][];
  weighted_matrix: number[][];
  ideal_positive: number[];
  ideal_negative: number[];
  ranking: RankingResult[]; // terurut berdasarkan peringkat
  unsorted_results: RankingResult[]; // urutan sama dengan urutan alternatif yang dikirim
}
// Catatan: field `criteria` dari backend sengaja tidak dipakai (selalu berisi kriteria dataset default).
export interface DssResult {
  alpha: number;
  ahp: AhpResult;
  entropy: EntropyResult;
  hybrid_weights: number[];
  topsis: TopsisResult;
}
export interface DefaultDataset {
  criteria: { id: string; name: string; type: CriterionType; unit: string }[];
  alternative_ids: string[];
  alternative_names: string[];
  decision_matrix: number[][];
  pairwise_matrix: number[][];
}

/* ---------- Input pengguna (state bersama antar halaman) ---------- */

/** Peta nilai perbandingan berpasangan skala Saaty: key `${rowCritId}__${colCritId}` -> angka (> 0). */
export type PairwiseMap = Record<string, number>;

export const pairKey = (rowId: string, colId: string) => `${rowId}__${colId}`;

export interface DssInputs {
  criteria: Criterion[];
  alternatives: Alternative[];
  values: MatrixValues;
  pairwise: PairwiseMap;
}

/* ---------- Konversi state frontend -> format backend ---------- */

// Matriks perbandingan berpasangan n x n (skala Saaty). Diagonal = 1, sel tanpa entri default = 1.
export function buildPairwiseMatrix(
  criteria: Criterion[],
  pairwise: PairwiseMap,
): number[][] {
  return criteria.map((row, i) =>
    criteria.map((col, j) => {
      if (i === j) return 1;
      const direct = pairwise[pairKey(row.id, col.id)];
      if (direct !== undefined && Number.isFinite(direct) && direct > 0) {
        return direct;
      }
      const inverse = pairwise[pairKey(col.id, row.id)];
      if (inverse !== undefined && Number.isFinite(inverse) && inverse > 0) {
        return 1 / inverse;
      }
      return 1;
    }),
  );
}

// Matriks keputusan (alternatif x kriteria). Sel kosong / bukan angka -> error yang jelas.
export function buildDecisionMatrix(
  criteria: Criterion[],
  alternatives: Alternative[],
  values: MatrixValues,
): number[][] {
  return alternatives.map((alt) =>
    criteria.map((crit) => {
      const raw = (values[`${alt.id}_${crit.id}`] ?? "").trim();
      const num = Number(raw.replace(",", "."));
      if (raw === "" || !Number.isFinite(num)) {
        throw new Error(
          `Nilai belum valid pada ${alt.name.trim() || alt.code} - ${crit.name.trim() || crit.code}. Lengkapi di menu Data.`,
        );
      }
      return num;
    }),
  );
}

/* ---------- Pemanggilan API ---------- */

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new Error(
      `Tidak dapat terhubung ke backend (${API_URL}). Pastikan server backend berjalan.`,
    );
  }
  if (!res.ok) {
    let message = `Backend error ${res.status}`;
    try {
      const body = await res.json();
      if (typeof body.detail === "string") message = body.detail;
      else if (Array.isArray(body.detail)) message = "Data yang dikirim ke backend tidak valid.";
    } catch {
      // respons bukan JSON, pakai pesan default
    }
    throw new Error(message);
  }
  return res.json();
}

const postJson = <T>(path: string, body: unknown) =>
  request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

export const fetchDefaultDataset = () => request<DefaultDataset>("/api/v1/dataset/default");

export async function validateAhp(
  criteria: Criterion[],
  pairwise: PairwiseMap,
): Promise<AhpResult> {
  return postJson<AhpResult>("/api/v1/ahp/validate", {
    pairwise_matrix: buildPairwiseMatrix(criteria, pairwise),
  });
}

export async function evaluateDss(inputs: DssInputs, alpha: number): Promise<DssResult> {
  const { criteria, alternatives, values, pairwise } = inputs;
  return postJson<DssResult>("/api/v1/dss/evaluate", {
    decision_matrix: buildDecisionMatrix(criteria, alternatives, values),
    pairwise_matrix: buildPairwiseMatrix(criteria, pairwise),
    alpha,
    criteria_types: criteria.map((c) => c.type),
    alternative_ids: alternatives.map((a) => a.id),
    alternative_names: alternatives.map((a) => a.name.trim() || a.code),
  });
}

export const SENSITIVITY_ALPHAS = [0, 0.25, 0.5, 0.75, 1] as const;
export const fetchSensitivity = (inputs: DssInputs) =>
  Promise.all(SENSITIVITY_ALPHAS.map((a) => evaluateDss(inputs, a)));
