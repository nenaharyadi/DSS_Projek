import Link from "next/link";

interface HeroContentProps {
  /** URL tujuan ketika tombol Mulai diklik */
  startHref?: string;
}

/**
 * Komponen konten utama pada Landing Page SPOT.
 * Berisi judul sistem, deskripsi metode (AHP, Entropy, TOPSIS), dan tombol navigasi Mulai.
 */
export default function HeroContent({
  startHref = "/dashboard",
}: HeroContentProps) {
  return (
    <div className="flex flex-col justify-between min-h-screen w-full max-w-6xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-14 md:py-24">
      {/* Bagian Atas & Tengah: Informasi Utama */}
      <div className="my-auto pt-6">
        {/* Tagline Kategori */}
        <p className="text-base sm:text-lg md:text-xl font-semibold text-[#2b3a4a] tracking-wide mb-2.5">
          Decision Support System · Smart City Jatinangor
        </p>

        {/* Judul Utama */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black tracking-tight leading-none mb-2.5">
          SPOT
        </h1>

        {/* Kepanjangan SPOT */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-black leading-snug mb-1.5">
          Sensor Placement Optimization Tool
        </h2>

        {/* Sub-judul Bahasa Inggris */}
        <p className="text-sm sm:text-base md:text-lg font-normal text-gray-900 leading-relaxed mb-8">
          Decision Support System for Air Pollution Sensor Placement in
          Jatinangor
        </p>

        {/* Paragraf Deskripsi */}
        <p className="text-xs sm:text-sm md:text-[15px] text-gray-900 leading-relaxed max-w-3xl">
          SPOT merupakan sistem pendukung keputusan berbasis web yang digunakan
          untuk membantu menentukan prioritas lokasi pemasangan sensor polusi
          udara di wilayah Jatinangor melalui proses perhitungan multikriteria
          menggunakan metode AHP, Entropy, dan TOPSIS.
        </p>
      </div>

      {/* Bagian Bawah Kanan: Tombol Mulai */}
      <div className="flex justify-end mt-10">
        <Link
          href={startHref}
          className="inline-flex items-center justify-center bg-[#e59849] hover:bg-[#d48738] active:scale-[0.99] text-[#1e293b] font-semibold text-sm sm:text-base px-12 py-3 rounded-xl shadow-sm transition-all duration-200"
        >
          Mulai
        </Link>
      </div>
    </div>
  );
}
