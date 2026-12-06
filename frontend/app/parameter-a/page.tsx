"use client";

import { useEffect, useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import ParameterASliderCard from "@/components/parameter-a/ParameterASliderCard";
import ParameterAWeightsCard from "@/components/parameter-a/ParameterWeightsCard";
import ErrorNote from "@/components/ui/ErrorNote";
import type { CombinedWeightRow } from "@/components/parameter-a/types";
import { evaluateDss, type DssResult } from "@/lib/api";
import { useDss } from "@/lib/dss-context";
import { formatNumber } from "@/lib/format";

/**
 * Halaman Menu Parameter a (/parameter-a).
 * Menampilkan pengaturan slider Parameter a (alfa) serta tabel Bobot kriteria (Pakar, Data, Akhir).
 */
export default function ParameterAPage() {
  const { criteria, alternatives, values, importance, alpha, setAlpha } =
    useDss();
  const [result, setResult] = useState<DssResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Setiap alpha / data berubah: minta backend menghitung ulang bobot.
  // Jeda 250 ms supaya menggeser slider tidak mengirim request di setiap langkah.
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      evaluateDss({ criteria, alternatives, values, importance }, alpha)
        .then((res) => {
          if (cancelled) return;
          setResult(res);
          setError(null);
        })
        .catch((err: Error) => {
          if (cancelled) return;
          setResult(null);
          setError(err.message);
        });
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [criteria, alternatives, values, importance, alpha]);

  const rows: CombinedWeightRow[] | undefined = result
    ? criteria.map((c, i) => ({
        id: c.id,
        code: c.code,
        expertWeight: formatNumber(result.ahp.weights_ahp[i]),
        dataWeight: formatNumber(result.entropy.weights_entropy[i]),
        finalWeight: formatNumber(result.hybrid_weights[i]),
      }))
    : undefined;

  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <ErrorNote message={error} />
        <ParameterASliderCard alpha={alpha} onChangeAlpha={setAlpha} />
        <ParameterAWeightsCard rows={rows} />
      </div>
    </DssLayout>
  );
}
