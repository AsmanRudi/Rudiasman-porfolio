import { SpeedInsights } from "@vercel/speed-insights/next";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import React from "react";
import { ScrollAnimations } from "@/components/ui/ScrollAnimations";
import { pageMetadata, siteUrl, whatsappUrl } from "@/data/site";
import { FaWhatsapp } from "react-icons/fa";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundEffects } from "@/components/ui/BackgroundEffects";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Portofolio Rudi Asman Salim',
  authors: [{ name: 'Rudi Asman Salim' }],
  creator: 'Rudi Asman Salim',
  ...pageMetadata('Jasa Website & Aplikasi Bisnis | Rudi Asman Salim', 'Website bisnis, aplikasi dashboard, dan integrasi AI. Lihat proyek Rudi Asman Salim dan diskusikan kebutuhan Anda via WhatsApp.', '/'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        <a href="#main-content" className="skip-link">Lewati ke konten</a>
        <BackgroundEffects />
        <Navbar />
        <main id="main-content" tabIndex={-1} style={{ paddingTop: '80px', minHeight: 'calc(100vh - 200px)' }}>
          {children}
          <ScrollAnimations />
        </main>
        <Footer />
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-whatsapp"
          aria-label="Chat WhatsApp dengan Rudi Asman Salim"
          title="Diskusi proyek via WhatsApp"
        >
          <FaWhatsapp size={30} aria-hidden="true" />
        </a>
        <SpeedInsights />
      </body>
    </html>
  );
}
