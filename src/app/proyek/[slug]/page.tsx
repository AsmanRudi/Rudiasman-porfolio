import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies } from '@/data/case-studies';
import { pageMetadata } from '@/data/site';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return caseStudies.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const project = caseStudies.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(`Studi Kasus ${project.title} | Rudi Asman Salim`, project.description, `/proyek/${slug}`);
}
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params; const project = caseStudies.find(item => item.slug === slug);
  if (!project) notFound();
  return <article className="container editorial-page">
    <Link href="/#projects" className="text-link">← Kembali ke proyek</Link>
    <header className="editorial-header"><p className="eyebrow">Studi kasus / {project.category}</p><h1>{project.title}</h1><p>{project.description}</p><div className="tag-list">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div></header>
    <div className="case-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 1200px) 100vw, 1152px" loading="eager" fetchPriority="high" /></div>
    <div className="editorial-grid"><div><section><h2>Kebutuhan</h2><p>{project.problem}</p></section><section><h2>Kontribusi saya</h2><p>{project.contribution}</p></section><section><h2>Pendekatan implementasi</h2><p>{project.solution}</p></section><section><h2>Hasil yang dapat ditinjau</h2><p>{project.result}</p></section></div><aside className="stack-panel"><h2>Status & batas lingkup</h2><p>{project.status}</p><div className="actions">{'url' in project && project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="action-primary">Kunjungi website</a>}{'github' in project && project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="action-secondary">Lihat repositori</a>}</div><Link href="/#contact" className="text-link">Diskusikan proyek serupa →</Link></aside></div>
    <section><h2>Proyek lainnya</h2><div className="actions">{caseStudies.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/proyek/${item.slug}`} className="text-link">{item.title} →</Link>)}</div></section>
  </article>;
}
