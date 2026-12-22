import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';
import { services } from '@/data/services';
import { caseStudies } from '@/data/case-studies';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/en', '/for-recruiters', '/en/for-recruiters', ...services.flatMap(item => [`/layanan/${item.slug}`, `/en/layanan/${item.slug}`]), ...caseStudies.flatMap(item => [`/proyek/${item.slug}`, `/en/proyek/${item.slug}`])];
  return paths.map(path => ({ url: `${siteUrl}${path}` }));
}
