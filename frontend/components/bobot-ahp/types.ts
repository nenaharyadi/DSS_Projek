export interface AhpCriterionItem {
  id: string;
  code: string; // C1, C2, ..., C(n)
  name: string;
  importance: number; // Skala 1 - 9
}

export interface ConsistencyMetricRow {
  label: string;
  value: string;
  description: string;
}
