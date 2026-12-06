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
import {
  fetchDefaultDataset,
  pairKey,
  type PairwiseMap,
} from "@/lib/api";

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
  /** Nilai perbandingan berpasangan skala Saaty antar kriteria (key: `${rowId}__${colId}`). */
  pairwise: PairwiseMap;
  /** Mengubah sel (rowId, colId) dan otomatis mengisi kebalikannya (1 / value) pada (colId, rowId). */
  setPairwiseCell: (rowId: string, colId: string, value: number) => void;
  /** Mengembalikan matriks perbandingan berpasangan ke dataset default (atau semua = 1). */
  resetPairwiseToDefault: () => void;
  /** Memuat ulang dataset default 10 desa Jatinangor dari cache / backend. */
  loadDefaultDataset: () => Promise<void>;
  /** Mengosongkan form ke 2 alternatif x 3 kriteria kosong untuk input manual baru. */
  clearDataset: () => void;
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
  const [pairwise, setPairwise] = useState<PairwiseMap>({});
  const [alpha, setAlpha] = useState<number>(0.5);

  const defaultSnapshotRef = useRef<{
    criteria: Criterion[];
    alternatives: Alternative[];
    values: MatrixValues;
    pairwise: PairwiseMap;
  } | null>(null);
  const prefilled = useRef(false);

  const applyDefaultFromBackend = async () => {
    const ds = await fetchDefaultDataset();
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
    const pw: PairwiseMap = {};
    if (Array.isArray(ds.pairwise_matrix)) {
      crit.forEach((rowCrit, i) => {
        const row = ds.pairwise_matrix[i];
        if (!Array.isArray(row)) return;
        crit.forEach((colCrit, j) => {
          if (i !== j && typeof row[j] === "number" && row[j] > 0) {
            pw[pairKey(rowCrit.id, colCrit.id)] = row[j];
          }
        });
      });
    }
    defaultSnapshotRef.current = {
      criteria: crit,
      alternatives: alts,
      values: vals,
      pairwise: pw,
    };
    setCriteria(crit);
    setAlternatives(alts);
    setValues(vals);
    setPairwise(pw);
    setAlpha(0.5);
  };

  useEffect(() => {
    if (prefilled.current) return;
    prefilled.current = true;

    applyDefaultFromBackend().catch((err) =>
      console.error("Gagal ambil dataset default:", err),
    );
  }, []);

  const setPairwiseCell = (rowId: string, colId: string, value: number) => {
    if (rowId === colId || !Number.isFinite(value) || value <= 0) return;
    setPairwise((prev) => ({
      ...prev,
      [pairKey(rowId, colId)]: value,
      [pairKey(colId, rowId)]: 1 / value,
    }));
  };

  const resetPairwiseToDefault = () => {
    setPairwise({ ...(defaultSnapshotRef.current?.pairwise ?? {}) });
  };

  const loadDefaultDataset = async () => {
    const snap = defaultSnapshotRef.current;
    if (snap) {
      setCriteria(snap.criteria.map((c) => ({ ...c })));
      setAlternatives(snap.alternatives.map((a) => ({ ...a })));
      setValues({ ...snap.values });
      setPairwise({ ...snap.pairwise });
      setAlpha(0.5);
      return;
    }
    await applyDefaultFromBackend();
  };

  const clearDataset = () => {
    setCriteria(INITIAL_CRITERIA.map((c) => ({ ...c })));
    setAlternatives(INITIAL_ALTERNATIVES.map((a) => ({ ...a })));
    setValues({});
    setPairwise({});
    setAlpha(0.5);
  };

  return (
    <DssContext.Provider
      value={{
        criteria,
        setCriteria,
        alternatives,
        setAlternatives,
        values,
        setValues,
        pairwise,
        setPairwiseCell,
        resetPairwiseToDefault,
        loadDefaultDataset,
        clearDataset,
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
