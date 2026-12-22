import type { Metadata } from 'next';
import Link from 'next/link';
import { caseStudies } from '@/data/case-studies';
import { pageMetadata } from '@/data/site';

export const metadata: Metadata = pageMetadata('Full-Stack Developer Profile | Rudi Asman Salim', 'Rudi Asman Salim’s background, selected projects, and technical focus as a Full-Stack Developer.', '/en/for-recruiters', 'en_US');

export default function EnglishRecruiterPage() {
  return <article lang="en" className="container editorial-page">
    <Link href="/en" className="text-link">← Back to portfolio</Link>
    <header className="editorial-header"><p className="eyebrow">Based in Indonesia · Open to remote opportunities</p><h1>Rudi Asman Salim.<br />Full-Stack Developer.</h1><p>I build web interfaces, business applications, and API integrations. My project work includes React and Next.js frontends, Node.js backends, and application workflows.</p><div className="actions"><a href="mailto:rudydanjer@gmail.com?subject=Full-Stack%20Developer%20opportunity" className="action-primary">Contact me about a role</a><a href="https://www.linkedin.com/in/rudiasmansalim/" target="_blank" rel="noopener noreferrer" className="action-secondary">View LinkedIn</a></div></header>
    <div className="editorial-grid"><section><h2>Selected project work</h2>{caseStudies.map(project => <div className="recruiter-project" key={project.slug}><h3>{project.title}</h3><p>{project.tech.join(' · ')}</p><Link href={`/en/proyek/${project.slug}`} className="text-link">Review project scope and status →</Link></div>)}</section><aside className="stack-panel"><h2>Technical focus</h2><ul><li>React, Next.js, TypeScript</li><li>Node.js, Express, REST APIs</li><li>MongoDB and PostgreSQL</li><li>AI provider and API integration</li><li>Git and deployment workflows</li></ul><h2>Background</h2><p>D3 graduate with Full-Stack MERN training and internship experience as a Full-Stack Developer.</p><a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className="text-link">Explore GitHub ↗</a></aside></div>
  </article>;
}
