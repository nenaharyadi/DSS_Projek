import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DssProvider } from "@/lib/dss-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPOT - Sensor Placement Optimization Tool",
  description:
    "Decision Support System for Air Pollution Sensor Placement in Jatinangor menggunakan metode AHP, Entropy, dan TOPSIS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-gray-900">
        <DssProvider>{children}</DssProvider>
      </body>
    </html>
  );
}
