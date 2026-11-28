"use client";

import Link from "next/link";
import { AhpCriterionItem } from "./types";

interface BobotAhpInputCardProps {
  items: AhpCriterionItem[];
  onChangeImportance: (id: string, newValue: number) => void;
}

/**
 * Kartu bagian pertama pada halaman Bobot AHP:
 * "Bobot AHP (penilaian pakar)"
 * Menampilkan daftar kriteria beserta kontrol tingkat kepentingan (1-9) dengan tombol panah atas/bawah.
 */
export default function BobotAhpInputCard({
  items,
  onChangeImportance,
}: BobotAhpInputCardProps) {
  const handleStep = (id: string, current: number, delta: number) => {
    const next = Math.min(9, Math.max(1, current + delta));
    onChangeImportance(id, next);
  };

  const handleDirectInput = (id: string, raw: string) => {
    const parsed = parseInt(raw, 10);
    if (isNaN(parsed)) return;
    const clamped = Math.min(9, Math.max(1, parsed));
    onChangeImportance(id, clamped);
  };

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Judul Kartu */}
      <h2 className="text-base sm:text-lg font-semibold text-[#1e293b]">
        Bobot AHP (penilaian pakar)
      </h2>

      {/* Keterangan Skala */}
      <div className="text-[11px] sm:text-xs text-[#475569] mt-1.5 mb-5 leading-relaxed">
        <p>Pilih seberapa penting tiap kriteria. Keterangan:</p>
        <p>1 = Kurang penting</p>
        <p>9 = Paling penting</p>
      </div>

      {/* Header Tabel: Kriteria & Kepentingan (1-9) */}
      <div className="flex items-center justify-between gap-4 mb-3">
        <span className="text-xs sm:text-sm font-semibold text-[#1e293b]">
          Kriteria
        </span>
        <span className="w-36 sm:w-40 text-xs sm:text-sm font-semibold text-[#1e293b] text-left">
          Kepentingan (1-9)
        </span>
      </div>

      {/* Daftar Baris Kriteria */}
      <div className="flex flex-col pb-6 border-b border-gray-300">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 py-1"
          >
            {/* Kiri: Kode C1..C(n) + Kotak Nama Kriteria */}
            <div className="flex-1 flex items-center gap-3">
              <span className="w-8 shrink-0 text-xs font-semibold text-[#1e293b]">
                {item.code}
              </span>
              <div
                className={`flex-1 h-8 px-3 flex items-center bg-[#e9eff2] border border-gray-300 text-xs text-[#1e293b] ${
                  idx === 0 ? "rounded-t" : ""
                } ${idx === items.length - 1 ? "rounded-b" : ""}`}
              >
                {item.name}
              </div>
            </div>

            {/* Kanan: Kontrol Angka Kepentingan (1-9) dengan tombol ^ dan v */}
            <div className="w-36 sm:w-40 shrink-0 flex items-center h-7 rounded border border-gray-300 bg-[#e9eff2] px-2.5">
              <input
                type="text"
                inputMode="numeric"
                aria-label={`Nilai kepentingan ${item.code}`}
                value={item.importance}
                onChange={(e) => handleDirectInput(item.id, e.target.value)}
                className="w-full bg-transparent text-xs font-medium text-[#1e293b] focus:outline-none"
              />

              {/* Tombol Panah Atas (^) dan Bawah (v) */}
              <div className="flex items-center gap-1.5 shrink-0 select-none">
                <button
                  type="button"
                  onClick={() => handleStep(item.id, item.importance, 1)}
                  title="Tambah nilai kepentingan"
                  className="text-gray-700 hover:text-black p-0.5 cursor-pointer"
                >
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12l5-5 5 5"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(item.id, item.importance, -1)}
                  title="Kurangi nilai kepentingan"
                  className="text-gray-700 hover:text-black p-0.5 cursor-pointer"
                >
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 8l5 5 5-5"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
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
