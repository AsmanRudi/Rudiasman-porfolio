"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/data/case-studies';
import { liveProjects, featuredProjects, otherProjects } from '@/data/projects';
import { ImageLightbox } from '../ui/ImageLightbox';
import { caseStudiesEn } from '@/data/translations';

export function FeaturedProjectsSection({ english = false }: { english?: boolean }) {
  const [gallery, setGallery] = useState<{ src: string; alt: string }[] | null>(null);
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="eyebrow">{english ? 'Selected work' : 'Pilihan proyek'}</p>
        <div className="section-heading"><h2 className="section-title">{english ? 'From requirements to interfaces.' : 'Dari kebutuhan ke antarmuka.'}</h2></div>
        <div className="project-grid">
          {caseStudies.map((source, index) => { const project = english ? { ...source, ...caseStudiesEn[index] } : source;
            const projectUrl = project.slug === 'pulseai' && 'url' in project ? project.url : undefined;
            const repoUrl = project.slug === 'pulseai' && 'github' in project ? project.github : undefined;
            const image = <Image src={project.image} alt={english ? `${project.title} ${project.slug === 'pulseai' ? 'logo' : 'project interface'}` : project.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />;
            return (
            <article key={project.slug} className="work-card">
              {projectUrl ? <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="work-image" aria-label={`${english ? 'Visit website' : 'Kunjungi website'} ${project.title}`}>{image}</a> : <Link href={`${english ? '/en' : ''}/proyek/${project.slug}`} className="work-image" aria-label={`${english ? 'Read case study' : 'Baca studi kasus'} ${project.title}`}>{image}</Link>}
              <div className="work-body"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p>{projectUrl && <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="text-link">{english ? 'Visit website' : 'Kunjungi website'} <ArrowUpRight size={17} aria-hidden="true" /></a>}{repoUrl && <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-link">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>}<Link href={`${english ? '/en' : ''}/proyek/${project.slug}`} className="text-link">{english ? 'Read case study' : 'Baca studi kasus'} <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
            </article>
          ); })}
        </div>
        <div className="catalog-heading"><h3>{english ? 'Projects you can explore' : 'Website & aplikasi yang bisa dicoba'}</h3><p>{english ? 'Open a project to explore its available web version.' : 'Buka tautan proyek untuk mencoba versi web yang tersedia.'}</p></div>
        <div className="catalog-grid">
          {liveProjects.filter(project => project.image).map(project => (
            <article key={project.url} className="work-card">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="work-image" aria-label={`${english ? 'Visit website' : 'Kunjungi website'} ${project.title}`}>
                <Image src={project.image!.src} alt={project.image!.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </a>
              <div className="work-body"><p className="eyebrow">{english ? ({'Situs Perusahaan':'Company website','Situs Brand':'Brand website','Aplikasi Web':'Web application','Situs Personal':'Personal website','Aplikasi Bisnis':'Business application','Edukasi / AI':'Education / AI'} as Record<string,string>)[project.category] ?? project.category : project.category}</p><h4>{project.title}</h4><p>{english ? ({'Ruang Arsitek':'Architecture, interior design, and renovation services website.','Cafe coffee':'A cafe website with coffee menus, promotions, and a product catalog.','MejaServis':'Device repair services and marketplace in one web application.'} as Record<string,string>)[project.title] ?? project.description : project.description}</p><a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">{english ? 'Visit website' : 'Kunjungi website'} <ArrowUpRight size={17} aria-hidden="true" /></a></div>
            </article>
          ))}
        </div>
        <div className="catalog-grid">
          {liveProjects.filter(project => !project.image).map(project => <a key={project.url} href={project.url} target="_blank" rel="noopener noreferrer" className="catalog-link"><div><h4>{project.title}</h4><span>{project.category}</span></div><ArrowUpRight size={21} aria-hidden="true" /></a>)}
        </div>
        <details className="detail-panel"><summary>{english ? 'AI project galleries and other repositories' : 'Galeri proyek AI & repositori lainnya'}</summary><div className="detail-content">
          <div className="catalog-grid">{featuredProjects.map(project => <div key={project.id}><h4>{project.title}</h4><div className="actions"><button className="action-secondary" onClick={() => setGallery(project.images)}>{english ? 'Open gallery' : 'Buka galeri'} {project.title}</button><a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link">{english ? 'View repository' : 'Lihat repositori'} →</a>{'url' in project && project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">{english ? 'Visit website' : 'Kunjungi website'} →</a>}</div></div>)}</div>
          <div className="actions">{otherProjects.map(project => <a key={project.github} href={project.github} target="_blank" rel="noopener noreferrer" className="text-link">{project.title} ↗</a>)}</div>
        </div></details>
      </div>
      {gallery && <ImageLightbox isOpen onClose={() => setGallery(null)} images={gallery} />}
    </section>
  );
}
