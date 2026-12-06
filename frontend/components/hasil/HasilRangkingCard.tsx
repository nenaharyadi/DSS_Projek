import { PriorityLevel, RankingItem } from "./types";

interface HasilRankingCardProps {
  items?: RankingItem[];
}

const DEFAULT_RANKINGS: RankingItem[] = [
  { id: "a1", rank: "1", code: "A1", score: 0.85, level: "Tinggi" },
  { id: "a2", rank: "2", code: "A2", score: 0.85, level: "Sedang" },
  { id: "a3", rank: "3", code: "A3", score: 0.85, level: "Rendah" },
  { id: "an", rank: "n", code: "A(n)", score: 0.85, level: "Rendah" },
];

/**
 * Mengembalikan warna bar dan badge berdasarkan level prioritas (Tinggi, Sedang, Rendah)
 * dengan rasio kontras yang memenuhi standar aksesibilitas WCAG AA.
 */
function getLevelStyle(level: PriorityLevel) {
  switch (level) {
    case "Tinggi":
      return {
        barColor: "bg-[#b91c1c]",
        badgeColor: "bg-[#b91c1c] text-white",
      };
    case "Sedang":
      return {
        barColor: "bg-[#b8ad00]",
        badgeColor: "bg-[#d4c800] text-[#1e293b]",
      };
    case "Rendah":
      return {
        barColor: "bg-[#156d1b]",
        badgeColor: "bg-[#156d1b] text-white",
      };
  }
}

/**
 * Kartu bagian ketiga pada halaman Hasil:
 * "Peringkat"
 * Menampilkan bar gradasi skala prioritas (Rendah -> Tinggi) serta daftar peringkat alternatif
 * lengkap dengan progress bar, badge status prioritas, dan skor Ci.
 */
export default function HasilRankingCard({
  items = DEFAULT_RANKINGS,
}: HasilRankingCardProps) {
  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Judul Kartu */}
      <h2 className="text-base sm:text-lg font-semibold text-[#1e293b] mb-4">
        Peringkat
      </h2>

      {/* Bar Gradasi Legenda: Prioritas Rendah -> Prioritas Tinggi */}
      <div className="flex items-center justify-between gap-4 sm:gap-6 mb-6">
        <span className="text-[11px] sm:text-xs font-semibold text-[#1e293b] shrink-0">
          Prioritas Rendah
        </span>

        <div className="flex-1 max-w-xl h-3.5 rounded-full bg-gradient-to-r from-[#156d1b] via-[#d4c800] to-[#b91c1c]" />

        <span className="text-[11px] sm:text-xs font-semibold text-[#1e293b] shrink-0">
          Prioritas Tinggi
        </span>
      </div>

      {/* Daftar Baris Peringkat */}
      <div className="flex flex-col">
        {items.map((item, idx) => {
          const { barColor, badgeColor } = getLevelStyle(item.level);
          const fillPercent = Math.min(
            100,
            Math.max(0, Math.round(item.score * 100)),
          );
          const formattedScore = item.score.toFixed(2).replace(".", ",");

          return (
            <div
              key={item.id}
              className={`flex items-center justify-between gap-4 py-3.5 ${
                idx !== items.length - 1 ? "border-b border-gray-300" : ""
              }`}
            >
              {/* Kiri: Nomor Urut & Kode Alternatif */}
              <div className="flex items-center gap-4 sm:gap-5 w-36 sm:w-44 shrink-0">
                <span className="w-5 text-xs sm:text-sm font-semibold text-[#1e293b] shrink-0">
                  {item.rank}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#1e293b] truncate">
                  {item.code}
                  {item.name && <span className="ml-2 font-normal">{item.name}</span>}
                </span>
              </div>

              {/* Tengah: Progress Bar Skor */}
              <div className="flex-1 max-w-sm h-3.5 rounded-full bg-[#e9eff2] overflow-hidden">
                <div
                  className={`h-full rounded-full ${barColor}`}
                  style={{ width: `${fillPercent}%` }}
                />
              </div>

              {/* Kanan: Badge Kategori Prioritas & Skor Ci */}
              <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                <span
                  className={`inline-flex items-center justify-center w-20 py-1 rounded-full text-xs font-semibold ${badgeColor}`}
                >
                  {item.level}
                </span>

                <span className="w-10 text-right text-xs sm:text-sm font-semibold text-[#1e293b]">
                  {formattedScore}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
