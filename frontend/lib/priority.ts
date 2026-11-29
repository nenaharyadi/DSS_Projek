import type { PriorityLevel } from "@/components/hasil/types";

export function getPriorityLevel(score: number): PriorityLevel {
  if (score >= 0.66) return "Tinggi";
  if (score >= 0.33) return "Sedang";
  return "Rendah";
}

export function scoreToColor(score: number): string {
  const s = Math.min(1, Math.max(0, score));
  const stops = [[21,109,27],[212,200,0],[185,28,28]]; // hijau, kuning, merah
  const t = s * 2, i = Math.min(1, Math.floor(t)), f = t - i;
  const c = stops[i].map((v, k) => Math.round(v + (stops[i+1][k] - v) * f));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}