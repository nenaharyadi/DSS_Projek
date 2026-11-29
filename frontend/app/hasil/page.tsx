"use client";

import { useEffect, useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import HasilMapCard from "@/components/hasil/HasilMapCard";
import HasilSummaryCard from "@/components/hasil/HasilSummaryCard";
import HasilRankingCard from "@/components/hasil/HasilRangkingCard";
import HasilSensitivityCard from "@/components/hasil/HasilSensitivityCard";
import HasilCalculationStepsCard from "@/components/hasil/HasilCalculationStepsCard";
import type { RankingItem } from "@/components/hasil/types";
import { fetchSimulation, type RankingResult } from "@/lib/api";
import { getPriorityLevel } from "@/lib/priority";

export default function HasilPage() {
  // 1. "Kotak penyimpanan" untuk hasil dari backend. Awalnya kosong.
  const [ranking, setRanking] = useState<RankingResult[]>([]);

  // 2. Dijalankan SEKALI saat halaman dibuka: minta data ke backend.
  useEffect(() => {
    fetchSimulation(0.5)
      .then((hasil) => setRanking(hasil.topsis.ranking))
      .catch((err) => console.error("Gagal ambil data:", err));
  }, []);

  // 3. Ubah bentuk data backend jadi bentuk yang dimengerti kartu Peringkat.
  const rankingItems: RankingItem[] = ranking.map((r) => ({
    id: r.id,
    rank: String(r.rank),
    code: r.id,
    name: r.desa,
    score: r.score,
    level: getPriorityLevel(r.score),
  }));

  // 4. Tampilkan.
  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <HasilMapCard ranking={ranking} />
        <HasilSummaryCard />
        <HasilRankingCard items={rankingItems.length ? rankingItems : undefined} />
        <HasilSensitivityCard />
        <HasilCalculationStepsCard />
      </div>
    </DssLayout>
  );
}