import Link from 'next/link';
import { caseStudies } from '@/data/case-studies';
import { pageMetadata } from '@/data/site';

export const metadata = pageMetadata('Profil Developer Full-Stack | Rudi Asman Salim', 'Profil, pengalaman, proyek, dan keahlian teknis Rudi Asman Salim sebagai Full-Stack Developer.', '/for-recruiters');

export default function RecruiterPage() {
  return <article lang="id" className="container editorial-page">
    <Link href="/" className="text-link">← Kembali ke beranda</Link>
    <header className="editorial-header"><p className="eyebrow">Berbasis di Indonesia · Terbuka untuk peluang remote</p><h1>Rudi Asman Salim.<br />Full-Stack Developer.</h1><p>Saya membangun antarmuka web, aplikasi bisnis, dan integrasi API. Pengalaman proyek mencakup frontend React dan Next.js, backend Node.js, serta alur aplikasi.</p><div className="actions"><a href="mailto:rudydanjer@gmail.com?subject=Diskusi%20peluang%20Full-Stack%20Developer" className="action-primary">Hubungi saya soal peluang kerja</a><a href="https://www.linkedin.com/in/rudiasmansalim/" target="_blank" rel="noopener noreferrer" className="action-secondary">Lihat LinkedIn</a></div></header>
    <div className="editorial-grid"><section><h2>Proyek pilihan</h2>{caseStudies.map(project => <div className="recruiter-project" key={project.slug}><h3>{project.title}</h3><p>{project.tech.join(' · ')}</p><Link href={`/proyek/${project.slug}`} className="text-link">Lihat lingkup dan status proyek →</Link></div>)}</section><aside className="stack-panel"><h2>Fokus teknis</h2><ul><li>React, Next.js, TypeScript</li><li>Node.js, Express, REST API</li><li>MongoDB dan PostgreSQL</li><li>Integrasi provider AI dan API</li><li>Git dan alur deployment</li></ul><h2>Latar belakang</h2><p>Lulusan D3, mengikuti pelatihan Full-Stack MERN, dan memiliki pengalaman magang sebagai Full-Stack Developer.</p><a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className="text-link">Lihat GitHub ↗</a></aside></div>
  </article>;
}
