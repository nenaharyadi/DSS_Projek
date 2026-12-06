"use client";

import Link from "next/link";
import { formatNumber } from "@/lib/format";
import {
  AhpCriterionItem,
  SAATY_SCALE_OPTIONS,
  closestSaatyLabel,
  formatSaatyValue,
} from "./types";

interface BobotAhpInputCardProps {
  items: AhpCriterionItem[];
  matrix: number[][];
  weightsAhp?: number[];
  onChangePair: (rowId: string, colId: string, newValue: number) => void;
  onResetDefault?: () => void;
}

/**
 * Kartu bagian pertama pada halaman Bobot AHP:
 * "Bobot AHP — Perbandingan Berpasangan (Skala Saaty)"
 * Pakar mengisi keterkaitan/perbandingan antar pasangan kriteria (Ci dibanding Cj)
 * pada skala Saaty 1/9 hingga 9. Segitiga bawah otomatis terisi kebalikannya (1 / a_ij).
 */
export default function BobotAhpInputCard({
  items,
  matrix,
  weightsAhp,
  onChangePair,
  onResetDefault,
}: BobotAhpInputCardProps) {
  const handleSelectChange = (rowId: string, colId: string, label: string) => {
    const opt = SAATY_SCALE_OPTIONS.find((o) => o.label === label);
    if (opt) onChangePair(rowId, colId, opt.value);
  };

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Judul Kartu & Tombol Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base sm:text-lg font-semibold text-[#1e293b]">
          Bobot AHP (penilaian pakar)
        </h2>

        {onResetDefault && (
          <button
            type="button"
            onClick={onResetDefault}
            className="h-8 px-3.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-xs font-medium text-[#1e293b] transition-colors cursor-pointer shrink-0"
          >
            Reset Matriks Default
          </button>
        )}
      </div>

      {/* Keterangan Skala Saaty */}
      <div className="text-[11px] sm:text-xs text-[#475569] mt-1.5 mb-5 leading-relaxed">
        <p>
          Bandingkan kepentingan kriteria di baris terhadap kriteria di kolom
          (segitiga bawah terisi kebalikannya otomatis). Keterangan skala Saaty:
        </p>
        <p>
          1 = Sama penting, 3 = Sedikit lebih penting, 5 = Lebih penting, 7 =
          Sangat lebih penting, 9 = Mutlak lebih penting (2, 4, 6, 8 = nilai
          antara; 1/2 - 1/9 = kolom lebih penting).
        </p>
      </div>

      {/* Tabel Interaktif Matriks Perbandingan Berpasangan n x n */}
      <div className="w-full overflow-x-auto pb-4 border-b border-gray-300">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-xs font-semibold text-[#1e293b]">
              <th className="py-2.5 pr-4 sticky left-0 bg-white z-10 min-w-[11rem]">
                Kriteria
              </th>
              {items.map((col) => (
                <th
                  key={`head_${col.id}`}
                  title={col.name || col.code}
                  className="py-2.5 px-1.5 text-center min-w-[4.25rem]"
                >
                  {col.code}
                </th>
              ))}
              <th className="py-2.5 pl-3 text-right min-w-[5.5rem]">
                Bobot AHP
              </th>
            </tr>
          </thead>

          <tbody className="text-xs text-[#1e293b]">
            {items.map((row, i) => (
              <tr
                key={`row_${row.id}`}
                className={
                  i === items.length - 1
                    ? "border-b border-gray-300"
                    : "border-b border-gray-100"
                }
              >
                {/* Label Baris: Kode + Nama Kriteria menyatu di tabel */}
                <td
                  title={row.name || row.code}
                  className="py-2 pr-4 sticky left-0 bg-white z-10 whitespace-nowrap"
                >
                  <span className="font-semibold">{row.code}</span>
                  {row.name && (
                    <span className="ml-2 font-normal text-[#475569]">
                      {row.name}
                    </span>
                  )}
                </td>

                {/* Sel Matriks */}
                {items.map((col, j) => {
                  const val = matrix[i]?.[j] ?? 1;

                  if (i === j) {
                    return (
                      <td key={`cell_${row.id}_${col.id}`} className="py-1.5 px-1 text-center">
                        <span className="inline-flex items-center justify-center w-full h-7 rounded bg-gray-100 text-gray-500 font-semibold">
                          1
                        </span>
                      </td>
                    );
                  }

                  if (i < j) {
                    return (
                      <td key={`cell_${row.id}_${col.id}`} className="py-1.5 px-1 text-center">
                        <select
                          aria-label={`Perbandingan ${row.code} terhadap ${col.code}`}
                          value={closestSaatyLabel(val)}
                          onChange={(e) =>
                            handleSelectChange(row.id, col.id, e.target.value)
                          }
                          className="w-full h-7 px-1 rounded border border-gray-300 bg-[#e9eff2] text-center text-xs font-medium text-[#1e293b] focus:outline-none focus:border-[#e59849] cursor-pointer"
                        >
                          {SAATY_SCALE_OPTIONS.map((opt) => (
                            <option key={opt.label} value={opt.label}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  }

                  // Segitiga bawah: kebalikan otomatis (1 / a_ji)
                  return (
                    <td
                      key={`cell_${row.id}_${col.id}`}
                      title={`Kebalikan dari ${col.code} vs ${row.code}`}
                      className="py-1.5 px-1 text-center text-[#64748b] font-medium"
                    >
                      {formatSaatyValue(val)}
                    </td>
                  );
                })}

                {/* Bobot Prioritas AHP */}
                <td className="py-2 pl-3 text-right font-semibold text-[#1e293b] whitespace-nowrap">
                  {weightsAhp && weightsAhp[i] !== undefined
                    ? formatNumber(weightsAhp[i], 4)
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tombol Selanjutnya */}
      <div className="flex justify-end mt-5">
        <Link
          href="/parameter-a"
          className="inline-flex items-center justify-center bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-semibold text-xs sm:text-sm px-7 py-2 rounded-lg shadow-xs transition-colors"
        >
          Selanjutnya
        </Link>
      </div>
    </section>
  );
}
