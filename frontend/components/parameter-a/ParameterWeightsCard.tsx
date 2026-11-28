import { CombinedWeightRow } from "./types";

interface ParameterAWeightsCardProps {
  rows?: CombinedWeightRow[];
}

const DEFAULT_WEIGHT_ROWS: CombinedWeightRow[] = [
  {
    id: "c1",
    code: "C1",
    expertWeight: "-",
    dataWeight: "-",
    finalWeight: "-",
  },
  {
    id: "c2",
    code: "C2",
    expertWeight: "-",
    dataWeight: "-",
    finalWeight: "-",
  },
  {
    id: "c3",
    code: "C3",
    expertWeight: "-",
    dataWeight: "-",
    finalWeight: "-",
  },
  {
    id: "cn",
    code: "C(n)",
    expertWeight: "-",
    dataWeight: "-",
    finalWeight: "-",
  },
];

/**
 * Kartu bagian kedua pada halaman Parameter a:
 * "Bobot kriteria (jumlah = 1)"
 * Menampilkan tabel perbandingan bobot Pakar, Data, dan Akhir untuk setiap kriteria.
 */
export default function ParameterAWeightsCard({
  rows = DEFAULT_WEIGHT_ROWS,
}: ParameterAWeightsCardProps) {
  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Judul Kartu */}
      <h2 className="text-base sm:text-lg font-semibold text-[#1e293b] mb-4">
        Bobot kriteria (jumlah = 1)
      </h2>

      {/* Tabel Bobot Kriteria */}
      <div className="w-full overflow-x-auto pb-2">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-300 text-xs sm:text-[13px] font-semibold text-[#1e293b]">
              <th className="py-2.5 pr-4 w-2/5 font-semibold">Kriteria</th>
              <th className="py-2.5 px-4 w-1/6 text-center font-semibold">
                Pakar
              </th>
              <th className="py-2.5 px-4 w-1/6 text-center font-semibold">
                Data
              </th>
              <th className="py-2.5 pl-4 w-1/4 text-right pr-3 font-semibold">
                Akhir
              </th>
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
                <td className="py-3 px-4 text-center font-medium">
                  {row.expertWeight}
                </td>
                <td className="py-3 px-4 text-center font-medium">
                  {row.dataWeight}
                </td>
                <td className="py-3 pl-4 pr-5 text-right font-medium">
                  {row.finalWeight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
