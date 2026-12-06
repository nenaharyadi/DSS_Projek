"use client";

import { useEffect, useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import HasilMapCard from "@/components/hasil/HasilMapCard";
import HasilSummaryCard from "@/components/hasil/HasilSummaryCard";
import HasilRankingCard from "@/components/hasil/HasilRangkingCard";
import HasilSensitivityCard from "@/components/hasil/HasilSensitivityCard";
import HasilCalculationStepsCard from "@/components/hasil/HasilCalculationStepsCard";
import ErrorNote from "@/components/ui/ErrorNote";
import type { RankingItem } from "@/components/hasil/types";
import { evaluateDss, fetchSensitivity, type DssResult } from "@/lib/api";
import { useDss } from "@/lib/dss-context";
import { formatNumber } from "@/lib/format";
import { getPriorityLevel } from "@/lib/priority";

export default function HasilPage() {
  const { criteria, alternatives, values, importance, alpha } = useDss();

  // 1. "Kotak penyimpanan" untuk hasil dari backend. Awalnya kosong.
  const [result, setResult] = useState<DssResult | null>(null);
  const [sensitivity, setSensitivity] = useState<DssResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 2. Dijalankan saat halaman dibuka / input berubah: kirim data pengguna ke backend.
  //    - hasil utama memakai alpha dari halaman Parameter a
  //    - uji sensitivitas memakai alpha 0, 0,25, 0,5, 0,75, 1
  useEffect(() => {
    let cancelled = false;
    const inputs = { criteria, alternatives, values, importance };
    Promise.all([evaluateDss(inputs, alpha), fetchSensitivity(inputs)])
      .then(([main, sens]) => {
        if (cancelled) return;
        setResult(main);
        setSensitivity(sens);
        setError(null);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setResult(null);
        setSensitivity(null);
        setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [criteria, alternatives, values, importance, alpha]);

  // 3. Ubah bentuk data backend jadi bentuk yang dimengerti kartu-kartu.
  const ranking = result?.topsis.ranking ?? [];
  const codeById = new Map(alternatives.map((a) => [a.id, a.code]));

  const rankingItems: RankingItem[] = ranking.map((r) => ({
    id: r.id,
    rank: String(r.rank),
    code: codeById.get(r.id) ?? r.id,
    name: r.desa,
    score: r.score,
    level: getPriorityLevel(r.score),
  }));

  const sensitivityRows = sensitivity
    ? alternatives.map((a, i) => ({
        id: a.id,
        code: a.code,
        ranks: sensitivity.map((s) =>
          String(s.topsis.unsorted_results[i].rank),
        ) as [string, string, string, string, string],
      }))
    : undefined;

  const summaryText = ranking.length
    ? `Prioritas tertinggi: ${ranking[0].desa} (Ci ${formatNumber(ranking[0].score, 3)}).`
    : undefined;

  // 4. Tampilkan.
  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <ErrorNote message={error} />
        <HasilMapCard ranking={ranking} />
        <HasilSummaryCard summaryText={summaryText} />
        <HasilRankingCard items={rankingItems.length ? rankingItems : undefined} />
        <HasilSensitivityCard rows={sensitivityRows} />
        <HasilCalculationStepsCard
          criteriaCodes={criteria.map((c) => c.code)}
          alternativeCodes={alternatives.map((a) => a.code)}
          result={result}
        />
      </div>
    </DssLayout>
  );
}
