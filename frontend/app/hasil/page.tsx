import DssLayout from "@/components/layout/DssLayout";
import HasilMapCard from "@/components/hasil/HasilMapCard";
import HasilSummaryCard from "@/components/hasil/HasilSummaryCard";
import HasilRankingCard from "@/components/hasil/HasilRangkingCard";
import HasilSensitivityCard from "@/components/hasil/HasilSensitivityCard";
import HasilCalculationStepsCard from "@/components/hasil/HasilCalculationStepsCard";

/**
 * Halaman Menu Hasil (/hasil).
 * Menampilkan:
 * 1. Peta lokasi Jatinangor
 * 2. Kartu Hasil (deskripsi kesimpulan yang dapat disalin)
 * 3. Kartu Peringkat (urutan alternatif, progress bar, badge prioritas Tinggi/Sedang/Rendah, dan skor Ci)
 * 4. Kartu Collapsible Uji Sensitivitas
 * 5. Kartu Collapsible Langkah Perhitungan (Entropy & TOPSIS)
 */
export default function HasilPage() {
  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <HasilMapCard />
        <HasilSummaryCard />
        <HasilRankingCard />
        <HasilSensitivityCard />
        <HasilCalculationStepsCard />
      </div>
    </DssLayout>
  );
}
