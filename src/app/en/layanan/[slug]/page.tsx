import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import { servicesEn } from '@/data/translations';
import { pageMetadata, whatsappUrl } from '@/data/site';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const index = services.findIndex(item => item.slug === slug); if (index < 0) notFound();
  const service = servicesEn[index]; return pageMetadata(`${service.title} | Rudi Asman Salim`, service.summary, `/en/layanan/${slug}`, 'en_US');
}
export default async function EnglishService({ params }: Props) {
  const { slug } = await params; const index = services.findIndex(item => item.slug === slug); if (index < 0) notFound();
  const details = servicesEn[index];
  const translated = details;
  return <article className="container editorial-page" lang="en">
    <Link href="/en#services" className="text-link">← All services</Link>
    <header className="editorial-header"><p className="eyebrow">Service / {translated.title}</p><h1>{translated.title}</h1><p>{translated.summary}</p></header>
    <div className="editorial-grid"><div><section><h2>Who is this for?</h2><p>{details.audience}</p></section><section><h2>What can be included?</h2><ul>{details.deliverables.map(item => <li key={item}>{item}</li>)}</ul></section><section><h2>Project scope</h2><p>{details.scope}</p><p>Timeline and pricing are discussed after reviewing your requirements, pages, features, and available materials. No fixed package price is listed here.</p></section></div>
    <aside className="stack-panel"><h2>Discuss your project</h2><p>Share your needs, target users, and preferred timeline.</p><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-primary">Discuss on WhatsApp</a></aside></div>
    <section><h2>Other services</h2><div className="actions">{services.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/en/layanan/${item.slug}`} className="text-link">{servicesEn[services.indexOf(item)].title} →</Link>)}</div></section>
  </article>;
}
