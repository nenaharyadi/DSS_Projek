"use client";

import CollapsibleCard from "@/components/ui/CollapsibleCard";

interface SensitivityRow {
  id: string;
  code: string; // A1, A2, A3, A(n)
  ranks: [string, string, string, string, string]; // untuk a = 0,00 | 0,25 | 0,50 | 0,75 | 1,00
}

interface HasilSensitivityCardProps {
  rows?: SensitivityRow[];
}

const ALPHA_COLUMNS = [
  "a = 0,00",
  "a = 0,25",
  "a = 0,50",
  "a = 0,75",
  "a = 1,00",
];

const DEFAULT_SENSITIVITY_ROWS: SensitivityRow[] = [
  { id: "a1", code: "A1", ranks: ["-", "-", "-", "-", "-"] },
  { id: "a2", code: "A2", ranks: ["-", "-", "-", "-", "-"] },
  { id: "a3", code: "A3", ranks: ["-", "-", "-", "-", "-"] },
  { id: "an", code: "A(n)", ranks: ["-", "-", "-", "-", "-"] },
];

/**
 * Kartu bagian keempat pada halaman Hasil:
 * "Uji Sensitivitas"
 * Menampilkan tabel perubahan peringkat alternatif ketika nilai parameter a diubah dari 0,00 hingga 1,00.
 */
export default function HasilSensitivityCard({
  rows = DEFAULT_SENSITIVITY_ROWS,
}: HasilSensitivityCardProps) {
  return (
    <CollapsibleCard title="Uji Sensitivitas" defaultOpen={false}>
      <p className="text-[11px] sm:text-xs text-[#475569] mb-4">
        Peringkat tiap alternatif saat a diubah. Angka 1 berarti paling
        prioritas.
      </p>

      <div className="w-full overflow-x-auto pb-2">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
              <th className="py-2.5 pr-4 w-1/4 font-semibold">Alternatif</th>
              {ALPHA_COLUMNS.map((col) => (
                <th key={col} className="py-2.5 px-3 text-center font-semibold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="text-xs sm:text-[13px] text-[#1e293b]">
            {rows.map((row, idx) => (
              <tr
                key={row.id}
                className={
                  idx === rows.length - 1 ? "border-b border-gray-300" : ""
                }
              >
                <td className="py-3 pr-4 font-semibold">{row.code}</td>
                {row.ranks.map((val, cIdx) => (
                  <td
                    key={`${row.id}_a_${cIdx}`}
                    className="py-3 px-3 text-center font-medium"
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CollapsibleCard>
  );
}
