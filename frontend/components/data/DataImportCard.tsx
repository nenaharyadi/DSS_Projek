"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import CollapsibleCard from "@/components/ui/CollapsibleCard";

interface DataImportCardProps {
  /** Callback saat isi file CSV/Excel selesai dibaca */
  onImportData?: (rawText: string) => void;
}

/**
 * Kartu bagian kedua pada halaman Data:
 * "Unggah File dari Excel atau CSV"
 * Hanya menampilkan input pemilihan file (.xlsx, .xls, atau .csv) dan tombol Choose File.
 */
export default function DataImportCard({ onImportData }: DataImportCardProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    // Baca isi file CSV/TXT dan kirim ke tabel utama
    if (file.name.endsWith(".csv") || file.name.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result;
        if (typeof content === "string" && onImportData) {
          onImportData(content);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <CollapsibleCard
      title="Unggah File dari Excel atau CSV"
      defaultOpen={false}
    >
      <div className="space-y-4 pt-1">
        {/* Bagian Pilih File */}
        <div>
          <label className="block text-xs sm:text-[13px] text-gray-800 mb-1.5">
            <span className="font-semibold text-[#1e293b]">Pilih file</span>{" "}
            (.xlsx, .xls, atau .csv)
          </label>

          <div className="flex items-center gap-2.5 max-w-xl">
            {/* Kotak tampilan nama file */}
            <input
              type="text"
              readOnly
              aria-label="Nama file yang dipilih"
              value={fileName}
              placeholder=""
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 h-8 px-3 rounded border border-gray-300 bg-[#e9eff2] text-xs text-[#1e293b] cursor-pointer focus:outline-none"
            />

            {/* Input file tersembunyi */}
            <input
              ref={fileInputRef}
              type="file"
              aria-label="Pilih file Excel atau CSV"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Tombol Choose File */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="h-8 px-4 rounded-md bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-semibold text-xs transition-colors cursor-pointer shrink-0"
            >
              Choose File
            </button>
          </div>
        </div>

        {/* Tombol Selanjutnya di Pojok Kanan Bawah */}
        <div className="flex justify-end pt-1">
          <Link
            href="/bobot-ahp"
            className="inline-flex items-center justify-center bg-[#e59849] hover:bg-[#d48738] text-[#1e293b] font-semibold text-xs sm:text-sm px-7 py-2 rounded-lg shadow-xs transition-colors"
          >
            Selanjutnya
          </Link>
        </div>
      </div>
    </CollapsibleCard>
  );
}
