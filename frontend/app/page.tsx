import LeftAccentBar from "@/components/layout/LeftAccentBar";
import MapBackground from "@/components/landing/MapBackground";
import HeroContent from "@/components/landing/HeroComponent";

/**
 * Halaman Utama (Landing Page) aplikasi SPOT.
 */
export default function HomePage() {
  return (
    <main className="relative flex min-h-screen w-full overflow-hidden">
      {/* Panel aksen gelap di sebelah kiri */}
      <LeftAccentBar />

      {/* Area Konten Utama dengan Background Peta */}
      <section className="relative flex-1 flex flex-col justify-center">
        <MapBackground />
        <HeroContent startHref="/panduan" />
      </section>
    </main>
  );
}
