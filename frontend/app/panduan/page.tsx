import DssLayout from "@/components/layout/DssLayout";
import PanduanOverviewCard from "@/components/panduan/PanduanOverviewCard";
import LangkahPengisianCard from "@/components/panduan/LangkahPengisianCard";
import ImporDataGuideCard from "@/components/panduan/ImportDataGuideCard";
import IstilahCard from "@/components/panduan/IstilahCard";

/**
 * Halaman Panduan Penggunaan Sistem (/panduan).
 * Menampilkan 4 bagian panduan yang dapat dibuka/tutup (collapsible):
 * 1. Panduan Pengguna
 * 2. Langkah-langkah Pengisian
 * 3. Impor Data dari Excel atau CSV
 * 4. Istilah-istilah
 */
export default function PanduanPage() {
  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-4 pb-8">
        <PanduanOverviewCard />
        <LangkahPengisianCard />
        <ImporDataGuideCard />
        <IstilahCard />
      </div>
    </DssLayout>
  );
}
