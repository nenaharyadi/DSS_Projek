"use client";
import dynamic from "next/dynamic";
import type { RankingResult } from "@/lib/api";

const HasilMapInner = dynamic(() => import("./HasilMapInner"), { ssr: false });

export default function HasilMapCard({ ranking = [] }: { ranking?: RankingResult[] }) {
  return (
    <section className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden border border-gray-300 bg-gray-100">
      <HasilMapInner ranking={ranking} />
    </section>
  );
}