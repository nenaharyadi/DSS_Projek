"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type {
  Alternative,
  Criterion,
  MatrixValues,
} from "@/components/data/types";
import { fetchDefaultDataset } from "@/lib/api";

// Nilai awal (dipindahkan dari app/data/page.tsx). Dipakai sampai dataset default dari backend tiba.
const INITIAL_CRITERIA: Criterion[] = [
  { id: "c1", code: "C1", name: "", unit: "", type: "benefit" },
  { id: "c2", code: "C2", name: "", unit: "", type: "benefit" },
  { id: "c3", code: "C3", name: "", unit: "", type: "benefit" },
];

const INITIAL_ALTERNATIVES: Alternative[] = [
  { id: "a1", code: "A1", name: "" },
  { id: "a2", code: "A2", name: "" },
];

interface DssState {
  criteria: Criterion[];
  setCriteria: Dispatch<SetStateAction<Criterion[]>>;
  alternatives: Alternative[];
  setAlternatives: Dispatch<SetStateAction<Alternative[]>>;
  values: MatrixValues;
  setValues: Dispatch<SetStateAction<MatrixValues>>;
  /** Tingkat kepentingan AHP (1-9) per id kriteria. Kriteria tanpa entri dianggap 1. */
  importance: Record<string, number>;
  setImportance: Dispatch<SetStateAction<Record<string, number>>>;
  /** Parameter a (0-1), dipakai oleh halaman Parameter a dan Hasil. */
  alpha: number;
  setAlpha: Dispatch<SetStateAction<number>>;
}

const DssContext = createContext<DssState | null>(null);

/**
 * Menyimpan input pengguna yang dipakai bersama oleh halaman Data, Bobot AHP,
 * Parameter a, dan Hasil. Saat pertama dimuat, form diisi dari dataset default backend.
 */
export function DssProvider({ children }: { children: ReactNode }) {
  const [criteria, setCriteria] = useState<Criterion[]>(INITIAL_CRITERIA);
  const [alternatives, setAlternatives] =
    useState<Alternative[]>(INITIAL_ALTERNATIVES);
  const [values, setValues] = useState<MatrixValues>({});
  const [importance, setImportance] = useState<Record<string, number>>({});
  const [alpha, setAlpha] = useState<number>(0.5);

  const prefilled = useRef(false);
  useEffect(() => {
    if (prefilled.current) return;
    prefilled.current = true;

    fetchDefaultDataset()
      .then((ds) => {
        const crit: Criterion[] = ds.criteria.map((c) => ({
          id: c.id.toLowerCase(),
          code: c.id,
          name: c.name,
          unit: c.unit,
          type: c.type,
        }));
        const alts: Alternative[] = ds.alternative_ids.map((id, i) => ({
          id: id.toLowerCase(),
          code: id,
          name: ds.alternative_names[i],
        }));
        const vals: MatrixValues = {};
        alts.forEach((alt, i) =>
          crit.forEach((c, j) => {
            vals[`${alt.id}_${c.id}`] = String(ds.decision_matrix[i][j]);
          }),
        );
        setCriteria(crit);
        setAlternatives(alts);
        setValues(vals);
      })
      .catch((err) => console.error("Gagal ambil dataset default:", err));
  }, []);

  return (
    <DssContext.Provider
      value={{
        criteria,
        setCriteria,
        alternatives,
        setAlternatives,
        values,
        setValues,
        importance,
        setImportance,
        alpha,
        setAlpha,
      }}
    >
      {children}
    </DssContext.Provider>
  );
}

export function useDss(): DssState {
  const ctx = useContext(DssContext);
  if (!ctx) throw new Error("useDss harus dipakai di dalam <DssProvider>.");
  return ctx;
}
