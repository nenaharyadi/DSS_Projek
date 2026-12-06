"use client";

import Link from "next/link";
import { Alternative, Criterion, CriterionType, MatrixValues } from "./types";

interface DataMatrixCardProps {
  criteria: Criterion[];
  alternatives: Alternative[];
  values: MatrixValues;
  onAddCriterion: () => void;
  onRemoveCriterion: (id: string) => void;
  onUpdateCriterion: (
    id: string,
    field: "name" | "unit" | "type",
    value: string,
  ) => void;
  onAddAlternative: () => void;
  onRemoveAlternative: (id: string) => void;
  onUpdateAlternativeName: (id: string, name: string) => void;
  onUpdateCellValue: (altId: string, critId: string, val: string) => void;
  onLoadDefault?: () => void;
  onClearForm?: () => void;
}

/**
 * Kartu input utama: "Data Alternatif dan Kriteria".
 * Memungkinkan penambahan/penghapusan kriteria & alternatif secara dinamis,
 * pengisian nilai matriks, serta perhitungan otomatis Column Min, Max, dan Sum.
 */
export default function DataMatrixCard({
  criteria,
  alternatives,
  values,
  onAddCriterion,
  onRemoveCriterion,
  onUpdateCriterion,
  onAddAlternative,
  onRemoveAlternative,
  onUpdateAlternativeName,
  onUpdateCellValue,
  onLoadDefault,
  onClearForm,
}: DataMatrixCardProps) {
  // Hitung statistik kolom (Min, Max, Sum) untuk setiap kriteria
  const getColumnStats = (critId: string) => {
    const nums = alternatives
      .map((alt) => parseFloat(values[`${alt.id}_${critId}`]))
      .filter((n) => !isNaN(n));

    if (nums.length === 0) {
      return { min: "-", max: "-", sum: "-" };
    }

    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const sum = nums.reduce((acc, cur) => acc + cur, 0);

    const formatNum = (n: number) =>
      Number.isInteger(n) ? n.toString() : n.toFixed(2);

    return {
      min: formatNum(min),
      max: formatNum(max),
      sum: formatNum(sum),
    };
  };

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Header Kartu & Tombol Aksi Cepat */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base sm:text-lg font-semibold text-[#1e293b]">
          Data Alternatif dan Kriteria
        </h2>

        {(onLoadDefault || onClearForm) && (
          <div className="flex flex-wrap items-center gap-2">
            {onClearForm && (
              <button
                type="button"
                onClick={onClearForm}
                className="h-8 px-3.5 rounded-md border border-[#e08b8b] text-[#b91c1c] hover:bg-red-50 hover:border-red-400 text-xs font-medium transition-colors cursor-pointer"
              >
                Input Baru (Kosongkan)
              </button>
            )}
            {onLoadDefault && (
              <button
                type="button"
                onClick={onLoadDefault}
                className="h-8 px-4 rounded-md bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-semibold text-xs transition-colors cursor-pointer"
              >
                Muat Dataset Jatinangor
              </button>
            )}
          </div>
        )}
      </div>

      {/* Subheader & Tombol Tambah Kriteria */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-1 mb-5">
        <div className="space-y-0.5">
          <p className="text-xs text-[#475569]">
            Inputkan data alternatif dan kriteria.
          </p>
          <p className="text-[11px] text-[#64748b]">
            Arah prioritas TOPSIS: <strong>Benefit</strong> = nilai makin tinggi
            makin diprioritaskan; <strong>Cost</strong> = nilai makin rendah
            makin diprioritaskan.
          </p>
        </div>

        <div className="flex items-center gap-2 mx-auto sm:mx-0 sm:mr-auto sm:ml-64">
          <span className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
            Kriteria
          </span>
          <button
            type="button"
            onClick={onAddCriterion}
            title="Tambah Kriteria"
            className="w-5 h-5 flex items-center justify-center rounded bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-bold text-xs leading-none cursor-pointer transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Area Tabel Scrollable Horizontal jika kriteria banyak */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[640px]">
          {/* Bagian Header Kriteria (C1, C2, C3...) */}
          <div className="flex items-end gap-2.5 pb-3 border-b border-gray-300">
            {/* Kolom Kiri: Tombol Tambah Alternatif */}
            <div className="w-44 shrink-0 flex items-center gap-2 pb-1">
              <span className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                Alternatif
              </span>
              <button
                type="button"
                onClick={onAddAlternative}
                title="Tambah Alternatif"
                className="w-5 h-5 flex items-center justify-center rounded bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-bold text-xs leading-none cursor-pointer transition-colors"
              >
                +
              </button>
            </div>

            {/* Kolom-kolom Kriteria */}
            {criteria.map((crit, index) => (
              <div
                key={crit.id}
                className="w-36 shrink-0 flex flex-col gap-1.5"
              >
                {/* Kode Kriteria (C1, C2, dst.) */}
                <span className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                  C{index + 1}
                </span>

                {/* Input Nama Kriteria */}
                <input
                  type="text"
                  value={crit.name}
                  onChange={(e) =>
                    onUpdateCriterion(crit.id, "name", e.target.value)
                  }
                  placeholder={`Kriteria ${index + 1}`}
                  className="w-full h-8 px-2.5 rounded border border-gray-300 bg-[#e9eff2] text-center text-xs text-[#1e293b] placeholder:text-[#64748b] focus:outline-none focus:border-[#e59849]"
                />

                {/* Input Satuan */}
                <input
                  type="text"
                  value={crit.unit}
                  onChange={(e) =>
                    onUpdateCriterion(crit.id, "unit", e.target.value)
                  }
                  placeholder="Satuan"
                  className="w-full h-8 px-2.5 rounded border border-gray-300 bg-[#e9eff2] text-center text-xs text-[#1e293b] placeholder:text-[#64748b] focus:outline-none focus:border-[#e59849]"
                />

                {/* Pilihan Benefit / Cost (Dropdown) */}
                <select
                  aria-label={`Tipe kriteria ${crit.name || index + 1}`}
                  value={crit.type}
                  onChange={(e) =>
                    onUpdateCriterion(
                      crit.id,
                      "type",
                      e.target.value as CriterionType,
                    )
                  }
                  className="w-full h-8 px-2 rounded border border-gray-300 bg-[#e9eff2] text-center text-xs text-[#1e293b] focus:outline-none focus:border-[#e59849] cursor-pointer"
                >
                  <option value="benefit">Benefit</option>
                  <option value="cost">Cost</option>
                </select>

                {/* Tombol Hapus Kriteria */}
                <button
                  type="button"
                  onClick={() => onRemoveCriterion(crit.id)}
                  disabled={criteria.length <= 2}
                  className="w-full h-7 rounded border border-[#e08b8b] text-[#b91c1c] hover:bg-red-50 hover:border-red-400 disabled:opacity-40 disabled:pointer-events-none text-[11px] font-medium transition-colors cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            ))}

            {/* Spacer kanan untuk menyamakan posisi kolom tombol Hapus Alternatif */}
            <div className="w-28 shrink-0" />
          </div>

          {/* Baris-baris Alternatif (A1, A2...) */}
          <div className="flex flex-col gap-2.5 py-3">
            {alternatives.map((alt, index) => (
              <div key={alt.id} className="flex items-center gap-2.5">
                {/* Kode & Input Nama Alternatif */}
                <div className="w-44 shrink-0 flex items-center gap-2">
                  <span className="w-6 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                    A{index + 1}
                  </span>
                  <input
                    type="text"
                    value={alt.name}
                    onChange={(e) =>
                      onUpdateAlternativeName(alt.id, e.target.value)
                    }
                    placeholder={`Alternatif ${index + 1}`}
                    className="flex-1 h-8 px-2.5 rounded border border-gray-300 bg-[#e9eff2] text-xs text-[#1e293b] placeholder:text-[#64748b] focus:outline-none focus:border-[#e59849]"
                  />
                </div>

                {/* Sel Input Nilai untuk setiap Kriteria */}
                {criteria.map((crit) => {
                  const cellKey = `${alt.id}_${crit.id}`;
                  return (
                    <div key={crit.id} className="w-36 shrink-0">
                      <input
                        type="text"
                        inputMode="decimal"
                        aria-label={`Nilai ${alt.name} untuk ${crit.name}`}
                        value={values[cellKey] ?? ""}
                        onChange={(e) =>
                          onUpdateCellValue(alt.id, crit.id, e.target.value)
                        }
                        placeholder=""
                        className="w-full h-8 px-2.5 rounded border border-gray-300 bg-[#e9eff2] text-center text-xs text-[#1e293b] focus:outline-none focus:border-[#e59849]"
                      />
                    </div>
                  );
                })}

                {/* Tombol Hapus Alternatif */}
                <div className="w-28 shrink-0 pl-2">
                  <button
                    type="button"
                    onClick={() => onRemoveAlternative(alt.id)}
                    disabled={alternatives.length <= 2}
                    className="w-full h-7 rounded border border-[#e08b8b] text-[#b91c1c] hover:bg-red-50 hover:border-red-400 disabled:opacity-40 disabled:pointer-events-none text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Ringkasan Statistik Kolom: Column Min, Column Max, Column Sum */}
          <div className="mt-2 bg-[#e9eff2] rounded overflow-hidden text-xs text-[#1e293b]">
            {/* Baris Column Min */}
            <div className="flex items-center gap-2.5 px-3 py-2 border-b border-gray-300">
              <div className="w-44 shrink-0 font-semibold">Column Min</div>
              {criteria.map((crit) => (
                <div
                  key={crit.id}
                  className="w-36 shrink-0 text-center font-medium"
                >
                  {getColumnStats(crit.id).min}
                </div>
              ))}
              <div className="w-28 shrink-0" />
            </div>

            {/* Baris Column Max */}
            <div className="flex items-center gap-2.5 px-3 py-2 border-b border-gray-300">
              <div className="w-44 shrink-0 font-semibold">Column Max</div>
              {criteria.map((crit) => (
                <div
                  key={crit.id}
                  className="w-36 shrink-0 text-center font-medium"
                >
                  {getColumnStats(crit.id).max}
                </div>
              ))}
              <div className="w-28 shrink-0" />
            </div>

            {/* Baris Column Sum */}
            <div className="flex items-center gap-2.5 px-3 py-2">
              <div className="w-44 shrink-0 font-semibold">Column Sum</div>
              {criteria.map((crit) => (
                <div
                  key={crit.id}
                  className="w-36 shrink-0 text-center font-medium"
                >
                  {getColumnStats(crit.id).sum}
                </div>
              ))}
              <div className="w-28 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Tombol Selanjutnya */}
      <div className="flex justify-end mt-5">
        <Link
          href="/bobot-ahp"
          className="inline-flex items-center justify-center bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-semibold text-xs sm:text-sm px-7 py-2 rounded-lg shadow-xs transition-colors"
        >
          Selanjutnya
        </Link>
      </div>
    </section>
  );
}
