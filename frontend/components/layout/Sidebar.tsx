"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Panduan", href: "/panduan" },
  { label: "Data", href: "/data" },
  { label: "Bobot AHP", href: "/bobot-ahp" },
  { label: "Parameter a", href: "/parameter-a" },
  { label: "Hasil", href: "/hasil" },
];

/**
 * Komponen Sidebar Navigasi Utama untuk aplikasi DSS.
 * Menampilkan identitas sistem di bagian atas dan daftar menu di bawahnya.
 */
export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-52 md:w-56 shrink-0 bg-[#232f3e] text-white h-screen sticky top-0 flex flex-col select-none overflow-y-auto">
      {/* Header Sidebar */}
      <div className="px-5 pt-7 pb-4 border-b border-white/15">
        <Link href="/" className="block group">
          <h2 className="text-sm md:text-[15px] font-semibold leading-snug text-white group-hover:text-[#e59849] transition-colors">
            DSS - Prioritas Multi Kriteria
          </h2>
          <p className="text-[11px] text-gray-300 mt-1 tracking-wide">
            AHP - Entropy - TOPSIS
          </p>
        </Link>
      </div>

      {/* Daftar Menu Navigasi */}
      <nav className="flex flex-col gap-1.5 px-3.5 pt-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2.5 rounded-lg text-xs md:text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#e59849] text-[#1e293b] font-semibold shadow-sm"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
