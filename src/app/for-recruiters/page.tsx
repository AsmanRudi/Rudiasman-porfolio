import Link from 'next/link';
import { caseStudies } from '@/data/case-studies';
import { pageMetadata } from '@/data/site';

export const metadata = pageMetadata('Full-Stack Developer Portfolio | Rudi Asman Salim', 'Explore Rudi Asman Salim’s web development projects, React and Next.js interfaces, backend work, and AI integrations. Open to remote opportunities.', '/for-recruiters', 'en_US');

export default function RecruiterPage() {
  return <article lang="en" className="container editorial-page">
    <Link href="/" className="text-link">← Portfolio home</Link>
    <header className="editorial-header"><p className="eyebrow">Based in Indonesia · Open to remote opportunities</p><h1>Rudi Asman Salim.<br />Full-Stack Developer.</h1><p>I build web interfaces, business applications, and API integrations. My project work includes React and Next.js frontends, Node.js backends, and AI-assisted application workflows.</p><div className="actions"><a href="mailto:rudydanjer@gmail.com" className="action-primary">Contact me about a role</a><a href="https://www.linkedin.com/in/rudiasmansalim/" target="_blank" rel="noopener noreferrer" className="action-secondary">View LinkedIn</a></div></header>
    <div className="editorial-grid"><section><h2>Selected project work</h2>{caseStudies.map(project => <div className="recruiter-project" key={project.slug}><h3>{project.title}</h3><p>{project.tech.join(' · ')}</p><Link href={`/proyek/${project.slug}`} className="text-link">Read project scope and status (Indonesian) →</Link></div>)}</section><aside className="stack-panel"><h2>Technical focus</h2><ul><li>React, Next.js, TypeScript</li><li>Node.js, Express, REST APIs</li><li>MongoDB and PostgreSQL</li><li>AI provider and API integration</li><li>Git and deployment workflows</li></ul><p>AI tools support my development process. Code review and verification remain part of the work.</p><a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className="text-link">Explore GitHub ↗</a></aside></div>
  </article>;
}
