"use client";

import { useEffect, useMemo, useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import BobotAhpInputCard from "@/components/bobot-ahp/BobotAhpInputCard";
import BobotAhpConsistencyCard from "@/components/bobot-ahp/BobotAhpConsistencyCard";
import ErrorNote from "@/components/ui/ErrorNote";
import { AhpCriterionItem } from "@/components/bobot-ahp/types";
import {
  buildPairwiseMatrix,
  validateAhp,
  type AhpResult,
} from "@/lib/api";
import { useDss } from "@/lib/dss-context";
import { formatNumber } from "@/lib/format";

/**
 * Halaman Menu Bobot AHP (/bobot-ahp).
 * Menampilkan:
 * 1. Kartu Bobot AHP — Matriks perbandingan berpasangan skala Saaty (1/9 - 9)
 * 2. Kartu Konsistensi (λmax, CI, RI, CR) beserta dropdown detail matriks & normalisasi
 */
export default function BobotAhpPage() {
  const { criteria, pairwise, setPairwiseCell, resetPairwiseToDefault } =
    useDss();
  const [ahp, setAhp] = useState<AhpResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const items: AhpCriterionItem[] = useMemo(
    () =>
      criteria.map((c) => ({
        id: c.id,
        code: c.code,
        name: c.name,
      })),
    [criteria],
  );

  const pairwiseMatrix = useMemo(
    () => buildPairwiseMatrix(criteria, pairwise),
    [criteria, pairwise],
  );

  // Setiap matriks perbandingan berubah: minta backend menghitung bobot AHP & Consistency Ratio.
  useEffect(() => {
    let cancelled = false;
    validateAhp(criteria, pairwise)
      .then((res) => {
        if (cancelled) return;
        setAhp(res);
        setError(null);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setAhp(null);
        setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [criteria, pairwise]);

  const metrics = ahp
    ? [
        {
          label: "Lambda max (λmax)",
          value: formatNumber(ahp.lambda_max, 4),
          description: `Nilai eigen maksimum (n = ${criteria.length})`,
        },
        {
          label: "Consistency Index (CI)",
          value: formatNumber(ahp.ci, 4),
          description: "(λmax − n) / (n − 1)",
        },
        {
          label: "Random Index (RI)",
          value: formatNumber(ahp.ri, 2),
          description: `Indeks acak Saaty untuk n = ${criteria.length}`,
        },
        {
          label: "Consistency Ratio (CR)",
          value: formatNumber(ahp.cr, 4),
          description: "CI / RI (syarat konsisten: CR < 0,1)",
        },
        {
          label: "Status",
          value: ahp.is_consistent ? "Konsisten" : "Tidak Konsisten",
          description: ahp.status_message,
        },
      ]
    : undefined;

  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <ErrorNote message={error} />

        <BobotAhpInputCard
          items={items}
          matrix={pairwiseMatrix}
          weightsAhp={ahp?.weights_ahp}
          onChangePair={setPairwiseCell}
          onResetDefault={resetPairwiseToDefault}
        />

        <BobotAhpConsistencyCard
          isConsistent={ahp ? ahp.is_consistent : true}
          crDisplay={ahp ? formatNumber(ahp.cr, 4) : "-"}
          metrics={metrics}
          matrixCriteria={items}
          pairwiseMatrix={pairwiseMatrix}
          ahpResult={ahp}
        />
      </div>
    </DssLayout>
  );
}
