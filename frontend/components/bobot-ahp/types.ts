export interface AhpCriterionItem {
  id: string;
  code: string; // C1, C2, ..., C(n)
  name: string;
}

export interface ConsistencyMetricRow {
  label: string;
  value: string;
  description: string;
}

export interface SaatyOption {
  label: string;
  value: number;
}

/** 17 nilai standar skala Saaty (1/9 hingga 9) untuk perbandingan berpasangan AHP. */
export const SAATY_SCALE_OPTIONS: SaatyOption[] = [
  { label: "1/9", value: 1 / 9 },
  { label: "1/8", value: 1 / 8 },
  { label: "1/7", value: 1 / 7 },
  { label: "1/6", value: 1 / 6 },
  { label: "1/5", value: 1 / 5 },
  { label: "1/4", value: 1 / 4 },
  { label: "1/3", value: 1 / 3 },
  { label: "1/2", value: 1 / 2 },
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
];

/** Menampilkan angka matriks Saaty sebagai pecahan (misal 1/3) jika cocok, atau desimal koma. */
export function formatSaatyValue(val: number): string {
  const match = SAATY_SCALE_OPTIONS.find(
    (opt) => Math.abs(opt.value - val) < 1e-3,
  );
  if (match) return match.label;
  return val.toFixed(2).replace(".", ",");
}

/** Mencari nilai opsi Saaty terdekat untuk sinkronisasi dropdown <select>. */
export function closestSaatyLabel(val: number): string {
  let best = SAATY_SCALE_OPTIONS[8]; // "1"
  let minDiff = Infinity;
  for (const opt of SAATY_SCALE_OPTIONS) {
    const diff = Math.abs(opt.value - val);
    if (diff < minDiff) {
      minDiff = diff;
      best = opt;
    }
  }
  return best.label;
}
