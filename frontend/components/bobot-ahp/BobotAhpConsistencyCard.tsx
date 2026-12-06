"use client";

import { useState } from "react";
import type { AhpResult } from "@/lib/api";
import { formatNumber } from "@/lib/format";
import { AhpCriterionItem, ConsistencyMetricRow } from "./types";

interface BobotAhpConsistencyCardProps {
  isConsistent?: boolean;
  crDisplay?: string;
  metrics?: ConsistencyMetricRow[];
  matrixCriteria?: Pick<AhpCriterionItem, "id" | "code">[];
  pairwiseMatrix?: number[][];
  ahpResult?: AhpResult | null;
}

const DEFAULT_METRICS: ConsistencyMetricRow[] = [
  { label: "Lambda max (λmax)", value: "-", description: "-" },
  { label: "Consistency Index (CI)", value: "-", description: "-" },
  { label: "Random Index (RI)", value: "-", description: "-" },
  { label: "Consistency Ratio (CR)", value: "-", description: "-" },
  { label: "Status", value: "-", description: "-" },
];

const DEFAULT_MATRIX_CRITERIA: Pick<AhpCriterionItem, "id" | "code">[] = [
  { id: "c1", code: "C1" },
  { id: "c2", code: "C2" },
  { id: "c3", code: "C3" },
  { id: "cn", code: "C(n)" },
];

/**
 * Kartu bagian kedua pada halaman Bobot AHP:
 * Menggabungkan bagian "Konsistensi" (banner CR & tabel Uji konsistensi)
 * dan dropdown rincian Matriks perbandingan berpasangan & Matriks ternormalisasi.
 */
export default function BobotAhpConsistencyCard({
  isConsistent = true,
  crDisplay = "-",
  metrics = DEFAULT_METRICS,
  matrixCriteria = DEFAULT_MATRIX_CRITERIA,
  pairwiseMatrix,
  ahpResult = null,
}: BobotAhpConsistencyCardProps) {
  const [isMatrixOpen, setIsMatrixOpen] = useState(false);

  const fmt = (val: number | undefined, digits = 4) =>
    val === undefined ? "-" : formatNumber(val, digits);

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Bagian 1: Konsistensi */}
      <h2 className="text-base sm:text-lg font-semibold text-[#1e293b] mb-3.5">
        Konsistensi
      </h2>

      {/* Kotak Banner Status Konsistensi */}
      <div
        className={`w-full rounded-lg px-4 py-3 mb-6 text-xs sm:text-[13px] font-medium ${
          isConsistent
            ? "bg-[#e3f1e3] text-[#1b5e20]"
            : "bg-red-50 text-[#b91c1c]"
        }`}
      >
        {isConsistent
          ? `Konsisten. CR = ${crDisplay} (di bawah 0,1)`
          : `Tidak Konsisten. CR = ${crDisplay} (0,1 atau lebih — harap revisi perbandingan berpasangan di atas)`}
      </div>

      {/* Sub-judul Tabel Uji Konsistensi */}
      <h3 className="text-xs sm:text-sm font-semibold text-[#1e293b] mb-4">
        Uji konsistensi
      </h3>

      {/* Tabel Ukuran, Nilai, Keterangan */}
      <div className="w-full overflow-x-auto pb-5 border-b border-gray-300">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
              <th className="py-2.5 pr-4 w-2/5 font-semibold">Ukuran</th>
              <th className="py-2.5 px-4 w-1/4 text-center font-semibold">
                Nilai
              </th>
              <th className="py-2.5 pl-4 w-1/3 text-center font-semibold">
                Keterangan
              </th>
            </tr>
          </thead>
          <tbody className="text-xs text-[#1e293b]">
            {metrics.map((row) => (
              <tr key={row.label}>
                <td className="py-2 pr-4 font-semibold">{row.label}</td>
                <td className="py-2 px-4 text-center font-medium">
                  {row.value}
                </td>
                <td className="py-2 pl-4 text-center font-medium">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bagian 2: Dropdown Detail Matriks Perbandingan Berpasangan & Normalisasi */}
      <div className="pt-5">
        <button
          type="button"
          onClick={() => setIsMatrixOpen((prev) => !prev)}
          aria-expanded={isMatrixOpen}
          className="flex items-center gap-2 w-full text-left group cursor-pointer"
        >
          <span
            className={`text-xs text-black transition-transform duration-200 ${
              isMatrixOpen ? "rotate-0" : "-rotate-90"
            }`}
          >
            ▼
          </span>
          <h3 className="text-sm sm:text-base font-semibold text-[#1e293b] group-hover:text-black">
            Detail perhitungan matriks AHP (skala Saaty)
          </h3>
        </button>

        {isMatrixOpen && (
          <div className="mt-3">
            {/* Keterangan */}
            <p className="text-[11px] sm:text-xs text-gray-700 leading-relaxed mb-5">
              Rincian nilai desimal matriks perbandingan berpasangan, jumlah
              kolom (Column Sum), matriks ternormalisasi, bobot prioritas, dan
              Weight Sum Value dari hasil perhitungan backend.
            </p>

            {/* Tabel 1: Matriks Perbandingan Berpasangan */}
            <div className="mb-10">
              <h4 className="text-xs sm:text-sm font-semibold text-[#1e293b] mb-3.5">
                Matriks perbandingan berpasangan
              </h4>

              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                      <th className="py-2.5 pr-4 w-24 font-semibold">
                        Kriteria
                      </th>
                      {matrixCriteria.map((col) => (
                        <th
                          key={col.id}
                          className="py-2.5 px-2.5 text-center font-semibold"
                        >
                          {col.code}
                        </th>
                      ))}
                      <th className="py-2.5 pl-4 text-right font-semibold whitespace-nowrap">
                        Bobot Prioritas
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                    {matrixCriteria.map((row, i) => (
                      <tr
                        key={row.id}
                        className={
                          i === matrixCriteria.length - 1
                            ? "border-b border-gray-300"
                            : ""
                        }
                      >
                        <td className="py-2.5 pr-4 font-semibold">{row.code}</td>
                        {matrixCriteria.map((col, j) => (
                          <td
                            key={`${row.id}_${col.id}`}
                            className="py-2.5 px-2.5 text-center"
                          >
                            {fmt(pairwiseMatrix?.[i]?.[j], 3)}
                          </td>
                        ))}
                        <td className="py-2.5 pl-4 text-right font-medium">
                          {fmt(ahpResult?.weights_ahp[i], 4)}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                  <tfoot>
                    <tr className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                      <td className="pt-3.5 pb-2 pr-4 whitespace-nowrap">
                        Column Sum
                      </td>
                      {matrixCriteria.map((col, j) => (
                        <td
                          key={`sum_${col.id}`}
                          className="pt-3.5 pb-2 px-2.5 text-center"
                        >
                          {fmt(ahpResult?.column_sums[j], 3)}
                        </td>
                      ))}
                      <td className="pt-3.5 pb-2 pl-4 text-right">
                        {ahpResult ? formatNumber(1, 4) : "-"}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Tabel 2: Matriks Ternormalisasi */}
            <div className="pb-2">
              <h4 className="text-xs sm:text-sm font-semibold text-[#1e293b] mb-3.5">
                Matriks ternormalisasi
              </h4>

              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                      <th className="py-2.5 pr-4 w-24 font-semibold">
                        Kriteria
                      </th>
                      {matrixCriteria.map((col) => (
                        <th
                          key={col.id}
                          className="py-2.5 px-2.5 text-center font-semibold"
                        >
                          {col.code}
                        </th>
                      ))}
                      <th className="py-2.5 pl-4 text-right font-semibold whitespace-nowrap">
                        Weight Sum Value
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                    {matrixCriteria.map((row, i) => (
                      <tr
                        key={row.id}
                        className={
                          i === matrixCriteria.length - 1
                            ? "border-b border-gray-300"
                            : ""
                        }
                      >
                        <td className="py-2.5 pr-4 font-semibold">{row.code}</td>
                        {matrixCriteria.map((col, j) => (
                          <td
                            key={`norm_${row.id}_${col.id}`}
                            className="py-2.5 px-2.5 text-center"
                          >
                            {fmt(ahpResult?.normalized_matrix?.[i]?.[j], 4)}
                          </td>
                        ))}
                        <td className="py-2.5 pl-4 text-right font-medium">
                          {fmt(ahpResult?.weighted_sum?.[i], 4)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
