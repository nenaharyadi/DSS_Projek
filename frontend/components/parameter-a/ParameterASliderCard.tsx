"use client";

interface ParameterASliderCardProps {
  /** Nilai parameter a dalam rentang 0 hingga 1 (default: 0.5) */
  alpha: number;
  onChangeAlpha: (newAlpha: number) => void;
}

/**
 * Kartu bagian pertama pada halaman Parameter a:
 * Menampilkan slider penyeimbang antara bobot data (Entropy) dan bobot pakar (AHP).
 */
export default function ParameterASliderCard({
  alpha,
  onChangeAlpha,
}: ParameterASliderCardProps) {
  const percentage = Math.round(alpha * 100);

  // Format tampilan angka desimal dengan koma (misal 0,50)
  const formattedAlpha = alpha.toFixed(2).replace(".", ",");

  // Keterangan dinamis sesuai posisi slider
  const getDescription = (val: number) => {
    if (val === 0.5) return "Bobot seimbang antara pakar dan data.";
    if (val > 0.5) return "Bobot lebih mengutamakan penilaian pakar (AHP).";
    return "Bobot lebih mengutamakan variasi data (Entropy).";
  };

  return (
    <section className="border border-gray-300 rounded-xl bg-white px-5 sm:px-7 py-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Judul Kartu */}
      <h2 className="text-base sm:text-lg font-semibold text-[#1e293b]">
        Parameter a
      </h2>

      {/* Sub-deskripsi */}
      <p className="text-[11px] sm:text-xs text-[#475569] mt-1.5 mb-6">
        Sesuaikan mana yang lebih diutamakan dalam menentukan bobot.
      </p>

      {/* Baris Slider: Ikuti data — [Slider] — Ikuti Pakar — Nilai */}
      <div className="flex items-center gap-4 sm:gap-5 my-2">
        <span className="text-xs font-semibold text-[#1e293b] shrink-0">
          Ikuti data
        </span>

        {/* Custom Slider Track & Thumb */}
        <div className="relative flex-1 max-w-xl flex items-center h-6">
          {/* Track Background */}
          <div className="w-full h-3.5 rounded-full bg-[#e9eff2] overflow-hidden">
            {/* Track Fill Biru Tua */}
            <div
              className="h-full bg-[#003d82] rounded-l-full"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Thumb Bulat Biru Tua */}
          <div
            className="absolute w-6 h-6 rounded-full bg-[#003d82] shadow-sm pointer-events-none -translate-x-1/2"
            style={{ left: `${percentage}%` }}
          />

          {/* Input Range Transparan di Atasnya untuk Interaksi */}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            aria-label="Slider Parameter a"
            value={alpha}
            onChange={(e) => onChangeAlpha(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        <span className="text-xs font-semibold text-[#1e293b] shrink-0">
          Ikuti Pakar
        </span>

        <span className="text-lg sm:text-xl font-semibold text-[#1e293b] shrink-0 ml-2 min-w-[3.2rem] text-right">
          {formattedAlpha}
        </span>
      </div>

      {/* Keterangan Bawah */}
      <p className="text-[11px] sm:text-xs text-[#475569] mt-5">
        {getDescription(alpha)}
      </p>
    </section>
  );
}
