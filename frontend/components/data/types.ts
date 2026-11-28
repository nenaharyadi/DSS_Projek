export type CriterionType = "benefit" | "cost";

export interface Criterion {
  id: string;
  code: string; // C1, C2, dst.
  name: string;
  unit: string;
  type: CriterionType;
}

export interface Alternative {
  id: string;
  code: string; // A1, A2, dst.
  name: string;
}

/**
 * Nilai matriks keputusan: key berbentuk `${alternativeId}_${criterionId}`
 */
export type MatrixValues = Record<string, string>;
