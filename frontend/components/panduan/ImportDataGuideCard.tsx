import CollapsibleCard from "@/components/ui/CollapsibleCard";

/**
 * Kartu bagian ketiga pada halaman Panduan:
 * Menjelaskan aturan format tabel ketika mengimpor data dari file Excel atau CSV.
 */
export default function ImporDataGuideCard() {
  return (
    <CollapsibleCard title="Impor Data dari Excel atau CSV">
      <p className="leading-relaxed mb-2">
        Pengguna bisa mengunggah file dengan format (.xlsx, .xls, atau .csv).
        Pastikan susunan tabel di dalam file mengikuti aturan berikut:
      </p>

      <ul className="list-disc list-outside pl-5 space-y-1 leading-relaxed">
        <li>Kolom pertama untuk nama alternatif</li>
        <li>Baris pertama untuk nama kriteria</li>
        <li>
          Tambahkan (cost) di akhir nama kriteria jika lebih besar berarti
          prioritas lebih rendah, misal Ruang hijau (cost). Kriteria tanpa tanda
          itu dianggap benefit.
        </li>
      </ul>
    </CollapsibleCard>
  );
}
