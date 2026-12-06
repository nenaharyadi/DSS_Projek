"use client";

import CollapsibleCard from "@/components/ui/CollapsibleCard";
import type { DssResult } from "@/lib/api";
import { formatNumber } from "@/lib/format";

const DEFAULT_CRITERIA_COLS = ["C1", "C2", "C3", "C(n)"];
const DEFAULT_ALTERNATIVE_ROWS = ["A1", "A2", "A3", "A(n)"];
const ENTROPY_STEPS = ["Jumlah nilai", "Entropy Ej", "1 - Ej", "Bobot Entropy"];
const TOPSIS_SCORE_COLS = ["D+", "D-", "Ci", "Peringkat"];

/**
 * Sub-komponen header bar berwarna biru gelap (#232f3e) untuk tiap tahapan perhitungan.
 */
function StepSectionBanner({ title }: { title: string }) {
  return (
    <div className="w-full rounded-xl bg-[#232f3e] text-white px-4 py-2.5 text-xs sm:text-[13px] font-semibold mb-3">
      {title}
    </div>
  );
}

/**
 * Kartu bagian kelima pada halaman Hasil:
 * "Langkah Perhitungan"
 * Menampilkan rincian tabel perhitungan untuk:
 * 1. Langkah Entropy
 * 2. TOPSIS: matriks ternormalisasi R
 * 3. TOPSIS: matriks terbobot V (beserta A+ dan A-)
 * 4. TOPSIS: jarak dan skor (D+, D-, Ci, Peringkat)
 */
interface HasilCalculationStepsCardProps {
  /** Kode kriteria sesuai urutan kolom data (default: placeholder). */
  criteriaCodes?: string[];
  /** Kode alternatif sesuai urutan baris data (default: placeholder). */
  alternativeCodes?: string[];
  /** Hasil perhitungan dari backend. Jika kosong, semua sel menampilkan "-". */
  result?: DssResult | null;
}

export default function HasilCalculationStepsCard({
  criteriaCodes = DEFAULT_CRITERIA_COLS,
  alternativeCodes = DEFAULT_ALTERNATIVE_ROWS,
  result = null,
}: HasilCalculationStepsCardProps) {
  const CRITERIA_COLS = criteriaCodes;
  const ALTERNATIVE_ROWS = alternativeCodes;

  // Ambil angka dari array hasil backend; "-" jika belum ada hasil.
  const num = (v: number | undefined, digits = 4) =>
    v === undefined ? "-" : formatNumber(v, digits);
  const topsis = result?.topsis;

  // Isi sel tabel Langkah Entropy per baris langkah.
  const entropyCell = (step: string, j: number) => {
    if (!result) return "-";
    if (step === "Entropy Ej") return num(result.entropy.entropy_values[j]);
    if (step === "1 - Ej") return num(result.entropy.divergence_values[j]);
    if (step === "Bobot Entropy") return num(result.entropy.weights_entropy[j]);
    return "-"; // "Jumlah nilai": belum disediakan backend
  };

  // Isi sel tabel jarak & skor per kolom (D+, D-, Ci, Peringkat).
  const scoreCell = (alt: number, col: string) => {
    const r = topsis?.unsorted_results[alt];
    if (!r) return "-";
    if (col === "D+") return num(r.d_plus);
    if (col === "D-") return num(r.d_minus);
    if (col === "Ci") return num(r.score);
    return String(r.rank);
  };

  return (
    <CollapsibleCard title="Langkah Perhitungan" defaultOpen={false}>
      <div className="space-y-8 pt-1 pb-2">
        {/* 1. Langkah Entropy */}
        <div>
          <StepSectionBanner title="Langkah Entropy" />

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                  <th className="py-2.5 pr-4 w-2/5 font-semibold">Langkah</th>
                  {CRITERIA_COLS.map((col) => (
                    <th
                      key={`ent_head_${col}`}
                      className="py-2.5 px-3 text-center font-semibold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                {ENTROPY_STEPS.map((step, idx) => (
                  <tr
                    key={step}
                    className={
                      idx === ENTROPY_STEPS.length - 1
                        ? "border-b border-gray-300"
                        : ""
                    }
                  >
                    <td className="py-2.5 pr-4 font-semibold">{step}</td>
                    {CRITERIA_COLS.map((col, j) => (
                      <td
                        key={`ent_${step}_${col}`}
                        className="py-2.5 px-3 text-center font-medium"
                      >
                        {entropyCell(step, j)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. TOPSIS: matriks ternormalisasi R */}
        <div>
          <StepSectionBanner title="TOPSIS: matriks ternormalisasi R" />

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                  <th className="py-2.5 pr-4 w-2/5 font-semibold">
                    Alternatif
                  </th>
                  {CRITERIA_COLS.map((col) => (
                    <th
                      key={`r_head_${col}`}
                      className="py-2.5 px-3 text-center font-semibold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                {ALTERNATIVE_ROWS.map((alt, idx) => (
                  <tr
                    key={`r_${alt}`}
                    className={
                      idx === ALTERNATIVE_ROWS.length - 1
                        ? "border-b border-gray-300"
                        : ""
                    }
                  >
                    <td className="py-2.5 pr-4 font-semibold">{alt}</td>
                    {CRITERIA_COLS.map((col, j) => (
                      <td
                        key={`r_${alt}_${col}`}
                        className="py-2.5 px-3 text-center font-medium"
                      >
                        {num(topsis?.normalized_matrix[idx]?.[j])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. TOPSIS: matriks terbobot V */}
        <div>
          <StepSectionBanner title="TOPSIS: matriks terbobot V" />

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                  <th className="py-2.5 pr-4 w-2/5 font-semibold">
                    Alternatif
                  </th>
                  {CRITERIA_COLS.map((col) => (
                    <th
                      key={`v_head_${col}`}
                      className="py-2.5 px-3 text-center font-semibold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                {/* Baris Bobot Akhir */}
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Bobot Akhir</td>
                  {CRITERIA_COLS.map((col, j) => (
                    <td
                      key={`v_bobot_${col}`}
                      className="py-2.5 px-3 text-center font-medium"
                    >
                      {num(result?.hybrid_weights[j])}
                    </td>
                  ))}
                </tr>

                {/* Baris Alternatif A1..A(n) */}
                {ALTERNATIVE_ROWS.map((alt, idx) => (
                  <tr
                    key={`v_${alt}`}
                    className={
                      idx === ALTERNATIVE_ROWS.length - 1
                        ? "border-b border-gray-300"
                        : ""
                    }
                  >
                    <td className="py-2.5 pr-4 font-semibold">{alt}</td>
                    {CRITERIA_COLS.map((col, j) => (
                      <td
                        key={`v_${alt}_${col}`}
                        className="py-2.5 px-3 text-center font-medium"
                      >
                        {num(topsis?.weighted_matrix[idx]?.[j])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>

              {/* Footer Solusi Ideal Positif (A+) & Ideal Negatif (A-) */}
              <tfoot className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                <tr>
                  <td className="pt-3 pb-1.5 pr-4">A+ (Ideal positif)</td>
                  {CRITERIA_COLS.map((col, j) => (
                    <td
                      key={`aplus_${col}`}
                      className="pt-3 pb-1.5 px-3 text-center font-medium"
                    >
                      {topsis ? num(topsis.ideal_positive[j]) : ""}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-1.5 pr-4">A- (Ideal negatif)</td>
                  {CRITERIA_COLS.map((col, j) => (
                    <td
                      key={`aminus_${col}`}
                      className="py-1.5 px-3 text-center font-medium"
                    >
                      {topsis ? num(topsis.ideal_negative[j]) : ""}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* 4. TOPSIS: jarak dan skor */}
        <div>
          <StepSectionBanner title="TOPSIS: jarak dan skor" />

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                  <th className="py-2.5 pr-4 w-2/5 font-semibold">
                    Alternatif
                  </th>
                  {TOPSIS_SCORE_COLS.map((col) => (
                    <th
                      key={`score_head_${col}`}
                      className="py-2.5 px-3 text-center font-semibold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                {/* Baris Bobot Akhir */}
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Bobot Akhir</td>
                  {TOPSIS_SCORE_COLS.map((col) => (
                    <td
                      key={`score_bobot_${col}`}
                      className="py-2.5 px-3 text-center font-medium"
                    >
                      -
                    </td>
                  ))}
                </tr>

                {/* Baris Alternatif A1..A(n) */}
                {ALTERNATIVE_ROWS.map((alt, idx) => (
                  <tr
                    key={`score_${alt}`}
                    className={
                      idx === ALTERNATIVE_ROWS.length - 1
                        ? "border-b border-gray-300"
                        : ""
                    }
                  >
                    <td className="py-2.5 pr-4 font-semibold">{alt}</td>
                    {TOPSIS_SCORE_COLS.map((col) => (
                      <td
                        key={`score_${alt}_${col}`}
                        className="py-2.5 px-3 text-center font-medium"
                      >
                        {scoreCell(idx, col)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </CollapsibleCard>
  );
}
