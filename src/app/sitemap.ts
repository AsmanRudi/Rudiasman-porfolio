import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';
import { services } from '@/data/services';
import { caseStudies } from '@/data/case-studies';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/for-recruiters', ...services.map(item => `/layanan/${item.slug}`), ...caseStudies.map(item => `/proyek/${item.slug}`)].map(path => ({ url: `${siteUrl}${path}` }));
}
