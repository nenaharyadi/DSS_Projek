import Sidebar from "./Sidebar";

interface DssLayoutProps {
  children: React.ReactNode;
  /** Judul halaman utama (default: "Decision Support System") */
  title?: string;
}

/**
 * Layout pembungkus untuk seluruh halaman di dalam sistem DSS (Panduan, Data, Bobot AHP, Parameter a, Hasil).
 * Menyediakan Sidebar di sebelah kiri dan area konten utama di sebelah kanan.
 */
export default function DssLayout({
  children,
  title = "Decision Support System",
}: DssLayoutProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-white text-[#1e293b]">
      {/* Navigasi Sidebar Kiri (Fixed / Tidak ikut scroll) */}
      <Sidebar />

      {/* Konten Utama Kanan (Hanya bagian ini yang scroll) */}
      <main className="flex-1 h-full overflow-y-auto px-6 sm:px-8 md:px-10 py-6 md:py-8">
        <div className="w-full">
          <h1 className="text-xl sm:text-2xl font-bold text-[#1e293b] mb-5">
            {title}
          </h1>
          {children}
        </div>
      </main>
    </div>
  );
}
