"use client";

import { useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import ParameterASliderCard from "@/components/parameter-a/ParameterASliderCard";
import ParameterAWeightsCard from "@/components/parameter-a/ParameterWeightsCard";

/**
 * Halaman Menu Parameter a (/parameter-a).
 * Menampilkan pengaturan slider Parameter a (alfa) serta tabel Bobot kriteria (Pakar, Data, Akhir).
 */
export default function ParameterAPage() {
  const [alpha, setAlpha] = useState<number>(0.5);

  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <ParameterASliderCard alpha={alpha} onChangeAlpha={setAlpha} />
        <ParameterAWeightsCard />
      </div>
    </DssLayout>
  );
}
