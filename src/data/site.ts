import type { Metadata } from 'next';

export const siteUrl = 'https://www.rudiasmandev.my.id';
export const whatsappUrl = 'https://wa.me/6282388587200';
export const siteName = 'Rudi Asman Salim';

export function pageMetadata(title: string, description: string, path: string, locale = 'id_ID'): Metadata {
  const isEnglishPath = path === '/en' || path.startsWith('/en/');
  const indonesianPath = isEnglishPath ? path.replace(/^\/en(?=\/|$)/, '') || '/' : path;
  const englishPath = isEnglishPath ? path : path === '/' ? '/en' : `/en${path}`;
  return {
    title, description,
    alternates: { canonical: path, languages: { 'id-ID': indonesianPath, 'en-US': englishPath, 'x-default': indonesianPath } },
    openGraph: { title, description, url: path, siteName, locale, type: 'website', images: [{ url: '/og-portfolio.png', width: 1200, height: 630, alt: 'Rudi Asman Salim — website, aplikasi bisnis, dan integrasi AI' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-portfolio.png'] },
  };
}
