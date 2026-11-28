import Image from "next/image";

/**
 * Komponen bagian pertama pada halaman Hasil:
 * Menampilkan peta Jatinangor (menggunakan gambar /images/bg-maps.png sementara sebelum integrasi peta interaktif).
 */
export default function HasilMapCard() {
  return (
    <section className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden border border-gray-300 shadow-[0_1px_3px_rgba(0,0,0,0.04)] bg-gray-100">
      <Image
        src="/images/bg-maps.png"
        alt="Peta Hasil Prioritas Lokasi Sensor Polusi Udara Jatinangor"
        fill
        priority
        className="object-cover object-center"
      />
    </section>
  );
}
