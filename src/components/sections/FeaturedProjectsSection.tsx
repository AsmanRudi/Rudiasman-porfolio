"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/data/case-studies';
import { deployedProjects, featuredProjects, otherProjects } from '@/data/projects';
import { ImageLightbox } from '../ui/ImageLightbox';

export function FeaturedProjectsSection() {
  const [gallery, setGallery] = useState<{ src: string; alt: string }[] | null>(null);
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="eyebrow">Pilihan proyek</p>
        <div className="section-heading"><h2 className="section-title">Dari kebutuhan ke antarmuka.</h2><p>Website, aplikasi bisnis, dan eksperimen AI yang saya kerjakan. Lihat implementasi serta batas lingkupnya.</p></div>
        <div className="project-grid">
          {caseStudies.map(project => (
            <article key={project.slug} className="work-card">
              <Link href={`/proyek/${project.slug}`} className="work-image" aria-label={`Baca studi kasus ${project.title}`}>
                <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
              </Link>
              <div className="work-body"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><Link href={`/proyek/${project.slug}`} className="text-link">Baca studi kasus <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
            </article>
          ))}
        </div>
        <div className="catalog-heading"><h3>Website & aplikasi di Vercel</h3><p>Tautan langsung untuk menjelajahi versi web yang tersedia.</p></div>
        <div className="catalog-grid">
          {deployedProjects.filter(project => project.image).map(project => (
            <article key={project.url} className="work-card">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="work-image" aria-label={`Kunjungi website ${project.title}`}>
                <Image src={project.image!.src} alt={project.image!.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </a>
              <div className="work-body"><p className="eyebrow">{project.category}</p><h4>{project.title}</h4><p>{project.description}</p><a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">Kunjungi website <ArrowUpRight size={17} aria-hidden="true" /></a></div>
            </article>
          ))}
        </div>
        <div className="catalog-grid">
          {deployedProjects.filter(project => !project.image).map(project => <a key={project.url} href={project.url} target="_blank" rel="noopener noreferrer" className="catalog-link"><div><h4>{project.title}</h4><span>{project.category}</span></div><ArrowUpRight size={21} aria-hidden="true" /></a>)}
        </div>
        <details className="detail-panel"><summary>Galeri proyek AI & repositori lainnya</summary><div className="detail-content">
          <div className="catalog-grid">{featuredProjects.map(project => <div key={project.id}><h4>{project.title}</h4><div className="actions"><button className="action-secondary" onClick={() => setGallery(project.images)}>Buka galeri {project.title}</button><a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link">Lihat repositori →</a></div></div>)}</div>
          <div className="actions">{otherProjects.map(project => <a key={project.github} href={project.github} target="_blank" rel="noopener noreferrer" className="text-link">{project.title} ↗</a>)}</div>
        </div></details>
      </div>
      {gallery && <ImageLightbox isOpen onClose={() => setGallery(null)} images={gallery} />}
    </section>
  );
}
