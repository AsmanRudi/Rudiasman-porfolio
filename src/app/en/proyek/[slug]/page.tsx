import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies } from '@/data/case-studies';
import { caseStudiesEn } from '@/data/translations';
import { pageMetadata } from '@/data/site';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return caseStudies.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const index = caseStudies.findIndex(item => item.slug === slug);
  if (index < 0) notFound(); const project = { ...caseStudies[index], ...caseStudiesEn[index] };
  return pageMetadata(`${project.title} Case Study | Rudi Asman Salim`, project.description, `/en/proyek/${slug}`, 'en_US');
}
export default async function EnglishCaseStudy({ params }: Props) {
  const { slug } = await params; const index = caseStudies.findIndex(item => item.slug === slug);
  if (index < 0) notFound(); const source = caseStudies[index]; const project = { ...source, ...caseStudiesEn[index] };
  return <article className="container editorial-page" lang="en">
    <Link href="/en#projects" className="text-link">← Back to projects</Link>
    <header className="editorial-header"><p className="eyebrow">Case study / {project.category}</p><h1>{project.title}</h1><p>{project.description}</p><div className="tag-list">{source.tech.map(tech => <span key={tech}>{tech}</span>)}</div></header>
    <div className="case-image"><Image src={source.image} alt={`${source.title} project interface`} fill sizes="(max-width: 1200px) 100vw, 1152px" loading="eager" fetchPriority="high" /></div>
    <div className="editorial-grid"><div><section><h2>Requirements</h2><p>{project.problem}</p></section><section><h2>My contribution</h2><p>{project.contribution}</p></section><section><h2>Implementation approach</h2><p>{project.solution}</p></section><section><h2>Reviewable outcomes</h2><p>{project.result}</p></section></div><aside className="stack-panel"><h2>Status and scope</h2><p>{project.status}</p><div className="actions">{'url' in source && source.url && <a href={source.url} target="_blank" rel="noopener noreferrer" className="action-primary">Visit website</a>}{'github' in source && source.github && <a href={source.github} target="_blank" rel="noopener noreferrer" className="action-secondary">View repository</a>}</div><Link href="/en#contact" className="text-link">Discuss a similar project →</Link></aside></div>
    <section><h2>Other projects</h2><div className="actions">{caseStudies.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/en/proyek/${item.slug}`} className="text-link">{item.title} →</Link>)}</div></section>
  </article>;
}
