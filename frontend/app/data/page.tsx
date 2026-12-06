"use client";

import DssLayout from "@/components/layout/DssLayout";
import DataMatrixCard from "@/components/data/DataMatrikxCard";
import DataImportCard from "@/components/data/DataImportCard";
import { Alternative, Criterion, MatrixValues } from "@/components/data/types";
import { useDss } from "@/lib/dss-context";

/**
 * Halaman Menu Data (/data).
 * Tempat pengguna menginput alternatif, kriteria, nilai matriks,
 * atau mengunggah/menempelkan data dari Excel/CSV.
 */
export default function DataPage() {
  const {
    criteria,
    setCriteria,
    alternatives,
    setAlternatives,
    values,
    setValues,
    loadDefaultDataset,
    clearDataset,
  } = useDss();

  // Tambah kriteria baru (maksimal 15 sesuai batasan sistem)
  const handleAddCriterion = () => {
    if (criteria.length >= 15) return;
    const nextNum = criteria.length + 1;
    const newCrit: Criterion = {
      id: `c_${Date.now()}`,
      code: `C${nextNum}`,
      name: "",
      unit: "",
      type: "benefit",
    };
    setCriteria((prev) => [...prev, newCrit]);
  };

  // Hapus kriteria (minimal 2 sesuai batasan sistem) dan rapikan kode C1..Cn
  const handleRemoveCriterion = (id: string) => {
    if (criteria.length <= 2) return;
    setCriteria((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c, idx) => ({ ...c, code: `C${idx + 1}` })),
    );
  };

  // Ubah nama, satuan, atau tipe kriteria
  const handleUpdateCriterion = (
    id: string,
    field: "name" | "unit" | "type",
    value: string,
  ) => {
    setCriteria((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    );
  };

  // Tambah alternatif baru (maksimal 30 sesuai batasan sistem)
  const handleAddAlternative = () => {
    if (alternatives.length >= 30) return;
    const nextNum = alternatives.length + 1;
    const newAlt: Alternative = {
      id: `a_${Date.now()}`,
      code: `A${nextNum}`,
      name: "",
    };
    setAlternatives((prev) => [...prev, newAlt]);
  };

  // Hapus alternatif (minimal 2 sesuai batasan sistem) dan rapikan kode A1..Am
  const handleRemoveAlternative = (id: string) => {
    if (alternatives.length <= 2) return;
    setAlternatives((prev) =>
      prev
        .filter((a) => a.id !== id)
        .map((a, idx) => ({ ...a, code: `A${idx + 1}` })),
    );
  };

  // Ubah nama alternatif
  const handleUpdateAlternativeName = (id: string, name: string) => {
    setAlternatives((prev) =>
      prev.map((a) => (a.id === id ? { ...a, name } : a)),
    );
  };

  // Ubah nilai sel matriks
  const handleUpdateCellValue = (
    altId: string,
    critId: string,
    val: string,
  ) => {
    setValues((prev) => ({
      ...prev,
      [`${altId}_${critId}`]: val,
    }));
  };

  // Parser sederhana ketika pengguna menempelkan tabel dari Excel/CSV
  const handlePasteData = (rawText: string) => {
    const lines = rawText
      .trim()
      .split(/\r?\n/)
      .map((line) => line.split(/\t|,|;/).map((cell) => cell.trim()))
      .filter((row) => row.length > 1);

    if (lines.length < 2) return;

    const headerRow = lines[0].slice(1);
    const dataRows = lines.slice(1);

    if (headerRow.length < 2 || dataRows.length < 2) return;

    const newCriteria: Criterion[] = headerRow
      .slice(0, 15)
      .map((rawName, idx) => {
        const isCost = /\(cost\)/i.test(rawName);
        const cleanName = rawName.replace(/\(cost\)/i, "").trim();
        return {
          id: `c_imp_${idx}`,
          code: `C${idx + 1}`,
          name: cleanName || `Kriteria ${idx + 1}`,
          unit: "",
          type: isCost ? "cost" : "benefit",
        };
      });

    const newAlternatives: Alternative[] = [];
    const newValues: MatrixValues = {};

    dataRows.slice(0, 30).forEach((row, rIdx) => {
      const altId = `a_imp_${rIdx}`;
      newAlternatives.push({
        id: altId,
        code: `A${rIdx + 1}`,
        name: row[0] || `Alternatif ${rIdx + 1}`,
      });

      newCriteria.forEach((crit, cIdx) => {
        const cellVal = row[cIdx + 1] ?? "";
        newValues[`${altId}_${crit.id}`] = cellVal;
      });
    });

    setCriteria(newCriteria);
    setAlternatives(newAlternatives);
    setValues(newValues);
  };

  return (
    <DssLayout title="Sensor Placement Optimization Tool - SPOT">
      <div className="flex flex-col gap-5 pb-8">
        <DataMatrixCard
          criteria={criteria}
          alternatives={alternatives}
          values={values}
          onAddCriterion={handleAddCriterion}
          onRemoveCriterion={handleRemoveCriterion}
          onUpdateCriterion={handleUpdateCriterion}
          onAddAlternative={handleAddAlternative}
          onRemoveAlternative={handleRemoveAlternative}
          onUpdateAlternativeName={handleUpdateAlternativeName}
          onUpdateCellValue={handleUpdateCellValue}
          onLoadDefault={() => {
            loadDefaultDataset().catch((err) =>
              console.error("Gagal memuat dataset default:", err),
            );
          }}
          onClearForm={clearDataset}
        />

        <DataImportCard onImportData={handlePasteData} />
      </div>
    </DssLayout>
  );
}
