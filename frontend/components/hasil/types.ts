export type PriorityLevel = "Tinggi" | "Sedang" | "Rendah";

export interface RankingItem {
  id: string;
  rank: string; // "1", "2", "3", "n"
  code: string; // "A1", "A2", "A3", "A(n)"
  score: number; // 0 - 1 (misal 0.85)
  level: PriorityLevel;
}
