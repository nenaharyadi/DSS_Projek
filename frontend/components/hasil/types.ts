export type PriorityLevel = "Tinggi" | "Sedang" | "Rendah";

export interface RankingItem {
  id: string;
  rank: string;
  code: string;
  name?: string;  
  score: number;
  level: PriorityLevel;
}