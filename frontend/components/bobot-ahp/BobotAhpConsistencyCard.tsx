"use client";

import { useState } from "react";
import { AhpCriterionItem, ConsistencyMetricRow } from "./types";

interface BobotAhpConsistencyCardProps {
  isConsistent?: boolean;
  crDisplay?: string;
  metrics?: ConsistencyMetricRow[];
  matrixCriteria?: Pick<AhpCriterionItem, "id" | "code">[];
}

const DEFAULT_METRICS: ConsistencyMetricRow[] = [
  { label: "Lamda max (λmax)", value: "-", description: "-" },
  { label: "Consistency Indec (CI)", value: "-", description: "-" },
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
 * Menggabungkan bagian "Konsistensi" (banner CR & tabel Uji konsentrasi)
 * dan dropdown "Matriks perbandingan berpasangan (skala Saaty)" di dalam satu container kartu yang sama.
 */
export default function BobotAhpConsistencyCard({
  isConsistent = true,
  crDisplay = "0,010",
  metrics = DEFAULT_METRICS,
  matrixCriteria = DEFAULT_MATRIX_CRITERIA,
}: BobotAhpConsistencyCardProps) {
  const [isMatrixOpen, setIsMatrixOpen] = useState(false);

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
          : `Tidak Konsisten. CR = ${crDisplay} (di atas 0,1)`}
      </div>

      {/* Sub-judul Tabel Uji Konsentrasi */}
      <h3 className="text-xs sm:text-sm font-semibold text-[#1e293b] mb-4">
        Uji konsentrasi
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

      {/* Bagian 2: Dropdown Matriks Perbandingan Berpasangan (Skala Saaty) di dalam container yang sama */}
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
            Matriks perbandingan berpasangan (skala Saaty)
          </h3>
        </button>

        {isMatrixOpen && (
          <div className="mt-3">
            {/* Keterangan Pengaturan */}
            <p className="text-[11px] sm:text-xs text-gray-700 leading-relaxed mb-5">
              Tiap sel menjawab: seberapa lebih penting kriteria di baris
              dibanding kolom. Mengubah di sini menggantikan pengaturan di atas
              sampai tingkat kepentingan diubah lagi.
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
                      <th className="py-2.5 pr-4 w-28 font-semibold">
                        Kriteria
                      </th>
                      {matrixCriteria.map((col) => (
                        <th
                          key={col.id}
                          className="py-2.5 px-3 w-16 text-center font-semibold"
                        >
                          {col.code}
                        </th>
                      ))}
                      <th className="py-2.5 px-2" />
                      <th className="py-2.5 pl-4 w-36 text-right font-semibold">
                        Bobot Prioritas
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                    {matrixCriteria.map((row, idx) => (
                      <tr
                        key={row.id}
                        className={
                          idx === matrixCriteria.length - 1
                            ? "border-b border-gray-300"
                            : ""
                        }
                      >
                        <td className="py-3 pr-4 font-semibold">{row.code}</td>
                        {matrixCriteria.map((col) => (
                          <td
                            key={`${row.id}_${col.id}`}
                            className="py-3 px-3 text-center"
                          />
                        ))}
                        <td className="py-3 px-2" />
                        <td className="py-3 pl-4 text-right font-medium" />
                      </tr>
                    ))}
                  </tbody>

                  <tfoot>
                    <tr className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                      <td className="pt-3.5 pb-2 pr-4">Column Sum</td>
                      {matrixCriteria.map((col) => (
                        <td
                          key={`sum_${col.id}`}
                          className="pt-3.5 pb-2 px-3 text-center"
                        />
                      ))}
                      <td className="pt-3.5 pb-2 px-2" />
                      <td className="pt-3.5 pb-2 pl-4 text-right" />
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
                      <th className="py-2.5 pr-4 w-28 font-semibold">
                        Kriteria
                      </th>
                      {matrixCriteria.map((col) => (
                        <th
                          key={col.id}
                          className="py-2.5 px-3 w-16 text-center font-semibold"
                        >
                          {col.code}
                        </th>
                      ))}
                      <th className="py-2.5 px-2" />
                      <th className="py-2.5 pl-4 w-40 text-right font-semibold">
                        Weight Sum Value
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
                    {matrixCriteria.map((row, idx) => (
                      <tr
                        key={row.id}
                        className={
                          idx === matrixCriteria.length - 1
                            ? "border-b border-gray-300"
                            : ""
                        }
                      >
                        <td className="py-3 pr-4 font-semibold">{row.code}</td>
                        {matrixCriteria.map((col) => (
                          <td
                            key={`norm_${row.id}_${col.id}`}
                            className="py-3 px-3 text-center"
                          />
                        ))}
                        <td className="py-3 px-2" />
                        <td className="py-3 pl-4 text-right font-medium" />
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
