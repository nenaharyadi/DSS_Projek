export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export interface RankingResult {
  id: string; desa: string; d_plus: number; d_minus: number; score: number; rank: number;
}
export interface DssResult {
  alpha: number;
  hybrid_weights: number[];
  topsis: { ranking: RankingResult[] };
}

export async function fetchSimulation(alpha: number): Promise<DssResult> {
  const res = await fetch(`${API_URL}/api/v1/dss/simulate?alpha=${alpha}`);
  if (!res.ok) throw new Error(`Backend error ${res.status}`);
  return res.json();
}

export const SENSITIVITY_ALPHAS = [0, 0.25, 0.5, 0.75, 1] as const;
export const fetchSensitivity = () =>
  Promise.all(SENSITIVITY_ALPHAS.map((a) => fetchSimulation(a)));