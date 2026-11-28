import CollapsibleCard from "@/components/ui/CollapsibleCard";

interface MethodBox {
  title: string;
  description: string;
  variant: "blue-gray" | "peach";
}

interface TermItem {
  term: string;
  definition: string;
}

const METHOD_BOXES: MethodBox[] = [
  {
    title: "AHP (Analytical Hierarchy Process)",
    description:
      "Metode pengambilan keputusan multikriteria yang membandingkan setiap kriteria dan pilihan secara berpasangan (skala 1-9) untuk menghitung bobot dan menghasilkan peringkat keputusan terbaik secara objektif.",
    variant: "blue-gray",
  },
  {
    title: "Entrophy",
    description:
      "Metode pembobotan objektif yang menentukan bobot setiap kriteria secara otomatis berdasarkan tingkat keragaman (variasi) data pada matriks keputusan, tanpa perlu penilaian subjektif dari pakar.",
    variant: "peach",
  },
  {
    title: "Hibrida",
    description:
      "Penggabungan dua atau lebih metode pengambilan keputusan untuk saling menutupi kelemahan masing-masing dan menghasilkan keputusan yang lebih akurat.",
    variant: "peach",
  },
  {
    title: "TOPSIS",
    description:
      "Metode pengambilan keputusan multi kriteria yang menentukan peringkat alternatif terbaik berdasarkan prinsip jarak terdekat ke solusi ideal positif (nilai terbaik) dan jarak terjauh dari solusi ideal negatif (nilai terburuk).",
    variant: "blue-gray",
  },
];

const ADDITIONAL_TERMS: TermItem[] = [
  {
    term: "Benefit dan Cost",
    definition:
      "Sifat kriteria yang menentukan arah penilaian. Pada kriteria Benefit, semakin besar nilainya maka semakin tinggi prioritasnya. Sedangkan pada kriteria Cost, semakin besar nilainya, maka semakin rendah prioritasnya.",
  },
  {
    term: "Consistency Ratio (CR)",
    definition:
      "Ukuran konsistensi penilaian pakar pada metode AHP. Nilai CR di bawah 0,1 berarti penilaian sudah konsisten dan layak digunakan.",
  },
  {
    term: "Parameter a (Alfa)",
    definition:
      "Nilai penyeimbang bobot gabungan bernilai 0 hingga 1. Semakin mendekati 1, bobot akhir semakin mengikuti penilaian pakar (AHP), dan semakin mendekati 0, bobot akhir semakin mengikuti variasi data objektif (Entrophy).",
  },
  {
    term: "Skor Ci",
    definition:
      "Nilai preferensi akhir setiap alternatif pada metode TOPSIS dengan rentang 0 hingga 1. Semakin tinggi skor Ci, maka semakin tinggi juga peringkat prioritas alternatif tersebut.",
  },
  {
    term: "Uji Sensitivitas",
    definition:
      "Pengujian untuk mengamati apakah urutan peringkat berubah atau tetap stabil ketika nilai a diubah-ubah.",
  },
  {
    term: "Batasan Sistem",
    definition:
      "Sistem hanya bisa mengolah 2 - 30 alternatif dan 2 - 15 kriteria. Selain itu, sistem hanya menghasilkan rekomendasi peringkat, untuk keputusan akhir tetap berada di tangan pengguna.",
  },
];

/**
 * Kartu bagian keempat pada halaman Panduan:
 * Menampilkan daftar istilah penting (AHP, Entrophy, Hibrida, TOPSIS, serta istilah teknis lainnya).
 */
export default function IstilahCard() {
  return (
    <CollapsibleCard title="Istilah-istilah">
      {/* Grid 2x2 Kotak Metode Utama */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 mb-5">
        {METHOD_BOXES.map((box) => {
          const bgClass =
            box.variant === "blue-gray" ? "bg-[#e7ecef]" : "bg-[#f3d5b5]";

          return (
            <div
              key={box.title}
              className={`${bgClass} rounded-xl p-4 sm:p-5 text-[#1e293b]`}
            >
              <h3 className="font-semibold text-xs sm:text-[13px] mb-1.5">
                {box.title}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-gray-800">
                {box.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Daftar Istilah Lainnya */}
      <div className="space-y-3">
        {ADDITIONAL_TERMS.map((item) => (
          <div key={item.term} className="leading-relaxed">
            <h4 className="font-semibold text-[#1e293b] mb-0.5">{item.term}</h4>
            <p className="text-gray-800">{item.definition}</p>
          </div>
        ))}
      </div>
    </CollapsibleCard>
  );
}
