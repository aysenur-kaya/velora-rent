import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Velora Rent | Premium Araç Kiralama Deneyimi",
  description: "Velora Rent ile premium araç kiralama deneyimini yaşayın. Renault Clio filomuzla hizmetinizdeyiz.",
  keywords: ["araç kiralama", "rent a car", "günlük araç kiralama", "ekonomik araç kiralama", "Renault Clio kiralama", "uygun fiyat araç kiralama", "premium rent a car"],
  openGraph: {
    title: "Velora Rent | Premium Araç Kiralama Deneyimi",
    description: "Premium araç kiralama deneyimi için Velora Rent'i tercih edin.",
    type: "website",
    locale: "tr_TR",
  },
  verification: {
    google: "MwzSgDXu_x4ylgE8xGrHxqNSvXiBcHjx3A5rmBrA_S4",
  },
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${inter.className} bg-background text-foreground antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
