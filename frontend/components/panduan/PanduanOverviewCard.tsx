import CollapsibleCard from "@/components/ui/CollapsibleCard";

/**
 * Kartu bagian pertama pada halaman Panduan:
 * Menjelaskan gambaran umum cara kerja sistem dan 4 menu utama.
 */
export default function PanduanOverviewCard() {
  return (
    <CollapsibleCard title="Panduan Pengguna">
      <p className="leading-relaxed mb-3">
        Sistem ini mengurutkan pilihan (alternatif) dari yang paling prioritas
        berdasarkan kriteria yang pengguna tentukan sendiri. Pengguna mengisi
        tabel kosong dan menentukan jumlah dan nama alternatif (misalnya desa,
        lokasi, atau program) serta kriterianya.
      </p>

      <ol className="list-decimal list-outside pl-5 space-y-1 leading-relaxed">
        <li>
          <span className="font-medium">Data:</span> Terdiri dari alternatif dan
          kriteria. Pengguna bisa menambah atau menghapus sesuai kebutuhan,
          pilih tipe benefit atau cost setiap kriteria, kemudian isi semua
          nilainya. Data juga bisa diunggah dari file (.xlsx, .xls, atau .csv).
        </li>
        <li>
          <span className="font-medium">Bobot AHP:</span> Nilai tingkat
          kepentingan setiap kriteria dari 1 sampai 9. Pastikan Consistency
          Ratio (CR) di bawah 0,1.
        </li>
        <li>
          <span className="font-medium">Parameter a:</span> Atur untuk memilih
          bobot, apakah bobot akan mengikuti penilaian pakar atau variasi data.
        </li>
        <li>
          <span className="font-medium">Hasil:</span> Lihat peta, hasil, dan
          peringkat.
        </li>
      </ol>
    </CollapsibleCard>
  );
}
