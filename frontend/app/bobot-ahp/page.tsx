"use client";

import { useState } from "react";
import DssLayout from "@/components/layout/DssLayout";
import BobotAhpInputCard from "@/components/bobot-ahp/BobotAhpInputCard";
import BobotAhpConsistencyCard from "@/components/bobot-ahp/BobotAhpConsistencyCard";
import { AhpCriterionItem } from "@/components/bobot-ahp/types";

const INITIAL_AHP_ITEMS: AhpCriterionItem[] = [
  { id: "c1", code: "C1", name: "", importance: 1 },
  { id: "c2", code: "C2", name: "", importance: 1 },
  { id: "c3", code: "C3", name: "", importance: 1 },
  { id: "c4", code: "C4", name: "", importance: 1 },
  { id: "c5", code: "C5", name: "", importance: 1 },
  { id: "cn", code: "C(n)", name: "", importance: 1 },
];

/**
 * Halaman Menu Bobot AHP (/bobot-ahp).
 * Menampilkan:
 * 1. Kartu Bobot AHP (penilaian pakar)
 * 2. Kartu Konsistensi yang di dalamnya menyatu dengan dropdown Matriks perbandingan berpasangan (skala Saaty)
 */
export default function BobotAhpPage() {
  const [items, setItems] = useState<AhpCriterionItem[]>(INITIAL_AHP_ITEMS);

  const handleChangeImportance = (id: string, newValue: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, importance: newValue } : item,
      ),
    );
  };

  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <BobotAhpInputCard
          items={items}
          onChangeImportance={handleChangeImportance}
        />

        <BobotAhpConsistencyCard />
      </div>
    </DssLayout>
  );
}
