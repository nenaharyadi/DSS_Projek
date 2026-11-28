import Image from "next/image";

/**
 * Komponen background peta Jatinangor dengan efek lapisan putih transparan (overlay)
 * agar teks di atasnya tetap jelas dan mudah dibaca.
 */
export default function MapBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden select-none pointer-events-none">
      <Image
        src="/images/bg-maps.png"
        alt="Peta wilayah Jatinangor"
        fill
        priority
        className="object-cover object-center blur-[2px] scale-105"
      />
      {/* Overlay putih semi-transparan dengan backdrop blur agar teks di atasnya kontras & jelas */}
      <div className="absolute inset-0 bg-white/82 backdrop-blur-[2px]" />
    </div>
  );
}
