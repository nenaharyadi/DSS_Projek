"use client";

import { useState } from "react";

interface HasilSummaryCardProps {
  summaryText?: string;
}

const DEFAULT_SUMMARY_TEXT =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

/**
 * Kartu bagian kedua pada halaman Hasil:
 * "Hasil"
 * Menampilkan deskripsi kesimpulan rekomendasi prioritas beserta tombol salin (copy) di pojok kanan atas.
 */
export default function HasilSummaryCard({
  summaryText = DEFAULT_SUMMARY_TEXT,
}: HasilSummaryCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Abaikan jika clipboard tidak diizinkan
    }
  };

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Judul Kartu */}
      <h2 className="text-base sm:text-lg font-semibold text-[#1e293b] mb-3.5">
        Hasil
      </h2>

      {/* Kotak Deskripsi Hasil */}
      <div className="relative flex items-center gap-4 rounded-xl bg-[#e9eff2] px-5 py-4 pr-12">
        {/* Lingkaran Indikator Merah */}
        <span
          aria-hidden="true"
          className="w-6 h-6 rounded-full bg-[#b91c1c] shrink-0"
        />

        {/* Teks Kesimpulan */}
        <p className="text-xs sm:text-[13px] font-medium text-[#1e293b] leading-relaxed">
          {summaryText}
        </p>

        {/* Tombol Salin (Copy) di Pojok Kanan Atas */}
        <button
          type="button"
          onClick={handleCopy}
          title={copied ? "Tersalin!" : "Salin teks hasil"}
          aria-label="Salin teks hasil"
          className="absolute top-2.5 right-3 p-1.5 rounded hover:bg-black/5 text-gray-700 hover:text-black transition-colors cursor-pointer"
        >
          {copied ? (
            <span className="text-[10px] font-semibold text-green-700">
              Copied
            </span>
          ) : (
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
