"use client";

import { useEffect, useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import BobotAhpInputCard from "@/components/bobot-ahp/BobotAhpInputCard";
import BobotAhpConsistencyCard from "@/components/bobot-ahp/BobotAhpConsistencyCard";
import ErrorNote from "@/components/ui/ErrorNote";
import { AhpCriterionItem } from "@/components/bobot-ahp/types";
import { validateAhp, type AhpResult } from "@/lib/api";
import { useDss } from "@/lib/dss-context";
import { formatNumber } from "@/lib/format";

/**
 * Halaman Menu Bobot AHP (/bobot-ahp).
 * Menampilkan:
 * 1. Kartu Bobot AHP (penilaian pakar)
 * 2. Kartu Konsistensi yang di dalamnya menyatu dengan dropdown Matriks perbandingan berpasangan (skala Saaty)
 */
export default function BobotAhpPage() {
  const { criteria, importance, setImportance } = useDss();
  const [ahp, setAhp] = useState<AhpResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Daftar kriteria mengikuti menu Data; tingkat kepentingan default 1.
  const items: AhpCriterionItem[] = criteria.map((c) => ({
    id: c.id,
    code: c.code,
    name: c.name,
    importance: importance[c.id] ?? 1,
  }));

  const handleChangeImportance = (id: string, newValue: number) => {
    setImportance((prev) => ({ ...prev, [id]: newValue }));
  };

  // Setiap kepentingan berubah: minta backend menghitung bobot AHP & Consistency Ratio.
  useEffect(() => {
    let cancelled = false;
    validateAhp(criteria, importance)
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
  }, [criteria, importance]);

  const metrics = ahp
    ? [
        { label: "Lamda max (λmax)", value: formatNumber(ahp.lambda_max, 4), description: "-" },
        { label: "Consistency Indec (CI)", value: formatNumber(ahp.ci, 4), description: "-" },
        { label: "Random Index (RI)", value: formatNumber(ahp.ri, 2), description: "-" },
        { label: "Consistency Ratio (CR)", value: formatNumber(ahp.cr, 4), description: "-" },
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
          onChangeImportance={handleChangeImportance}
        />

        <BobotAhpConsistencyCard
          isConsistent={ahp ? ahp.is_consistent : true}
          crDisplay={ahp ? formatNumber(ahp.cr, 3) : "-"}
          metrics={metrics}
          matrixCriteria={items}
        />
      </div>
    </DssLayout>
  );
}
