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
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-[#1e293b]">
            Bobot AHP — Perbandingan Berpasangan (Skala Saaty)
          </h2>
          <p className="text-[11px] sm:text-xs text-[#475569] mt-1 leading-relaxed">
            Bandingkan tingkat kepentingan kriteria di <strong>baris</strong>{" "}
            terhadap kriteria di <strong>kolom</strong>. Nilai di segitiga bawah
            otomatis menjadi kebalikannya (1 / nilai).
          </p>
        </div>

        {onResetDefault && (
          <button
            type="button"
            onClick={onResetDefault}
            className="h-8 px-3.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-xs font-medium text-[#1e293b] transition-colors cursor-pointer shrink-0"
          >
            Reset Matriks Default
          </button>
        )}
      </div>

      {/* Keterangan Skala Saaty */}
      <div className="mt-3 mb-4 rounded-lg bg-[#f8fafc] border border-gray-200 px-3.5 py-2.5 text-[11px] sm:text-xs text-[#475569] leading-relaxed">
        <span className="font-semibold text-[#1e293b]">Skala Saaty:</span>{" "}
        <strong>1</strong> = Sama penting · <strong>3</strong> = Sedikit lebih
        penting · <strong>5</strong> = Lebih penting · <strong>7</strong> =
        Sangat lebih penting · <strong>9</strong> = Mutlak lebih penting{" "}
        <span className="text-[#64748b]">
          (2, 4, 6, 8 = nilai antara; 1/2–1/9 = kriteria kolom lebih penting)
        </span>
      </div>

      {/* Legenda Kode & Nama Kriteria */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {items.map((item) => (
          <span
            key={`legend_${item.id}`}
            className="inline-flex items-center gap-1 rounded-md bg-[#e9eff2] px-2 py-1 text-[11px] text-[#1e293b]"
          >
            <strong className="font-semibold">{item.code}</strong>
            {item.name && <span className="text-[#475569]">: {item.name}</span>}
          </span>
        ))}
      </div>

      {/* Tabel Interaktif Matriks Perbandingan Berpasangan n x n */}
      <div className="w-full overflow-x-auto pb-4 border-b border-gray-300">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-xs font-semibold text-[#1e293b]">
              <th className="py-2.5 pr-3 sticky left-0 bg-white z-10 min-w-[4.5rem]">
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
                {/* Label Baris */}
                <td
                  title={row.name || row.code}
                  className="py-2 pr-3 font-semibold sticky left-0 bg-white z-10 whitespace-nowrap"
                >
                  {row.code}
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
