export interface CombinedWeightRow {
  id: string;
  code: string; // C1, C2, C3, C(n)
  expertWeight: string; // Bobot Pakar (AHP)
  dataWeight: string; // Bobot Data (Entropy)
  finalWeight: string; // Bobot Akhir (Hibrida)
}
