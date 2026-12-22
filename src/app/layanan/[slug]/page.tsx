import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import { deployedProjects } from '@/data/projects';
import { caseStudies } from '@/data/case-studies';
import { pageMetadata, whatsappUrl } from '@/data/site';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return pageMetadata(`${service.seoTitle} | Rudi Asman Salim`, service.summary, `/layanan/${slug}`);
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params; const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return <article className="container editorial-page">
    <Link href="/#services" className="text-link">← Semua layanan</Link>
    <header className="editorial-header"><p className="eyebrow">Layanan / {service.title}</p><h1>{service.seoTitle}</h1><p>{service.summary}</p></header>
    <div className="editorial-grid"><div><section><h2>Untuk siapa layanan ini?</h2><p>{service.audience}</p></section><section><h2>Apa yang bisa dikerjakan?</h2><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></section><section><h2>Lingkup & kebutuhan proyek</h2><p>{service.scope}</p><p>Estimasi biaya dan waktu diberikan setelah kebutuhan, jumlah halaman, fitur, serta materi dibahas. Belum ada harga paket tetap yang ditawarkan di halaman ini.</p></section></div>
    <aside className="stack-panel"><h2>Contoh proyek terkait</h2><ul className="related-projects">{service.examples.map(title => { const study = caseStudies.find(item => item.title === title); const deployed = deployedProjects.find(item => item.title === title); return <li key={title}>{study ? <Link href={`/proyek/${study.slug}`}>{title} — studi kasus →</Link> : deployed ? <a href={deployed.url} target="_blank" rel="noopener noreferrer">{title} — kunjungi web ↗</a> : title}</li>; })}</ul><h2>Mulai diskusi</h2><p>Ceritakan kebutuhan, target pengguna, dan jadwal yang direncanakan.</p><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-primary">Diskusi via WhatsApp</a></aside></div>
    <section><h2>Layanan terkait</h2><div className="actions">{services.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/layanan/${item.slug}`} className="text-link">{item.title} →</Link>)}</div></section>
  </article>;
}
