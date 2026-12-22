import type { Metadata } from 'next';

export const siteUrl = 'https://rudiasman-porfolio.vercel.app';
export const whatsappUrl = 'https://wa.me/6282388587200';
export const siteName = 'Rudi Asman Salim';

export function pageMetadata(title: string, description: string, path: string, locale = 'id_ID'): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, locale, type: 'website', images: [{ url: '/og-portfolio.png', width: 1200, height: 630, alt: 'Rudi Asman Salim — website, aplikasi bisnis, dan integrasi AI' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-portfolio.png'] },
  };
}
