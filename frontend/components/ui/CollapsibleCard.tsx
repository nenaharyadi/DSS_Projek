"use client";

import { useState } from "react";

interface CollapsibleCardProps {
  /** Judul kartu yang ditampilkan di samping ikon panah */
  title: string;
  /** Apakah kartu terbuka secara default */
  defaultOpen?: boolean;
  /** Isi konten kartu */
  children: React.ReactNode;
}

/**
 * Komponen kartu berbingkai (rounded border) yang dapat dibuka/tutup (collapsible)
 * dengan indikator segitiga (▼) di sebelah kiri judul.
 */
export default function CollapsibleCard({
  title,
  defaultOpen = false,
  children,
}: CollapsibleCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-6 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Header Kartu (Tombol Buka/Tutup) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex items-center gap-2 w-full text-left group cursor-pointer"
      >
        <span
          className={`text-xs text-black transition-transform duration-200 ${
            isOpen ? "rotate-0" : "-rotate-90"
          }`}
        >
          ▼
        </span>
        <h2 className="text-base sm:text-lg font-semibold text-[#1e293b] group-hover:text-black">
          {title}
        </h2>
      </button>

      {/* Isi Konten */}
      {isOpen && (
        <div className="mt-3 text-xs sm:text-[13px] text-gray-800">
          {children}
        </div>
      )}
    </section>
  );
}
