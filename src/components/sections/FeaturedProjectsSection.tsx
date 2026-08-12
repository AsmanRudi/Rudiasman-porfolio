"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Folder, Image as ImageIcon } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import styles from './FeaturedProjectsSection.module.css';
import { Button } from '../ui/Button';
import { ImageLightbox } from '../ui/ImageLightbox';

const featuredProjects = [
  {
    id: 'ai-tube-pro',
    title: 'AI-Tube-Pro',
    category: 'AI SaaS / AI Automation',
    description: 'AI-powered YouTube content automation platform designed to streamline the content creation workflow. Automates the process from idea to script, SEO, thumbnail generation, voiceover, and subtitles.',
    features: ['AI Script Generation', 'SEO Generation', 'Thumbnail Workflow', 'Voiceover', 'Subtitle', 'YouTube Integration'],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'Prisma', 'Google Gemini', 'Docker'],
    github: 'https://github.com/AsmanRudi/AI-Tube-Pro',
    images: [
      { src: '/images/ai-tube-pro/dashboard.png', alt: 'AI-Tube-Pro Dashboard View' },
      { src: '/images/ai-tube-pro/ai-script.png', alt: 'AI Script Generation Tool' },
      { src: '/images/ai-tube-pro/seo.png', alt: 'SEO Optimization Feature' },
      { src: '/images/ai-tube-pro/thumbnail.png', alt: 'Thumbnail Generation Workflow' }
    ],
    reverse: false
  },
  {
    id: 'ai-petshop-management',
    title: 'AI-Petshop-Management',
    category: 'AI Business Management / POS',
    description: 'AI-powered petshop management and POS platform designed around real business operations. Features comprehensive role-based access for admins, cashiers, doctors, and groomers, with integrated AI assistance.',
    features: ['Point of Sale', 'Inventory Management', 'Pet Management', 'Grooming', 'Financial Reports', 'AI Doctor'],
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Prisma', 'Google Gemini', 'Docker'],
    github: 'https://github.com/AsmanRudi/AI-Petshop-Management',
    images: [
      { src: '/images/ai-petshop-management/dashboard.png', alt: 'AI-Petshop-Management Dashboard' },
      { src: '/images/ai-petshop-management/pos.png', alt: 'Point of Sale Interface' },
      { src: '/images/ai-petshop-management/finance.png', alt: 'Financial Reports View' },
      { src: '/images/ai-petshop-management/ai-doctor.png', alt: 'AI Doctor Consultation' },
      { src: '/images/ai-petshop-management/customer.png', alt: 'Customer Management System' }
    ],
    reverse: true
  }
];

const otherProjects = [
  {
    title: 'digital-edge-web',
    github: 'https://github.com/AsmanRudi/digital-edge-web'
  },
  {
    title: 'QiaraStore',
    github: 'https://github.com/AsmanRudi/QiaraStore'
  },
  {
    title: 'aqstore-digital-showcase',
    github: 'https://github.com/AsmanRudi/aqstore-digital-showcase'
  }
];

export function FeaturedProjectsSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeProjectImages, setActiveProjectImages] = useState<{src: string, alt: string}[]>([]);

  const openLightbox = (images: {src: string, alt: string}[]) => {
    setActiveProjectImages(images);
    setLightboxOpen(true);
  };

  return (
    <section id="projects" className={`section ${styles.featuredProjects}`}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A selection of my best AI and Full-Stack applications.
          </p>
        </motion.div>

        <div className={styles.projectsList}>
          {featuredProjects.map((project) => (
            <motion.div 
              key={project.id}
              className={`${styles.projectCard} ${project.reverse ? styles.reverse : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div 
                className={styles.projectVisual} 
                onClick={() => openLightbox(project.images)}
                role="button"
                tabIndex={0}
                aria-label={`View screenshots for ${project.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(project.images);
                  }
                }}
              >
                <img 
                  src={project.images[0].src} 
                  alt={project.images[0].alt} 
                  className={styles.projectImage} 
                />
                <div className={styles.imageOverlay}>
                  <ImageIcon size={32} color="white" />
                  <span>View Gallery</span>
                </div>
              </div>
              
              <div className={styles.projectContent}>
                <div className={styles.projectCategory}>{project.category}</div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>
                
                <div className={styles.projectFeatures}>
                  {project.features.map(feature => (
                    <span key={feature} className={styles.featureTag}>{feature}</span>
                  ))}
                </div>

                <div className={styles.projectTech}>
                  {project.tech.map(tech => (
                    <span key={tech} className={styles.techBadge}>{tech}</span>
                  ))}
                </div>

                <div className={styles.projectLinks}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">
                      <FaGithub size={20} /> View Source
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <motion.div 
          className={styles.otherProjectsHeader}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h3 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-dark-1)' }}>Other Notable Work</h3>
        </motion.div>

        <div className={styles.otherProjectsGrid}>
          {otherProjects.map((project, index) => (
            <motion.a 
              key={index}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.otherProjectCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <Folder size={32} className={styles.folderIcon} />
              <h4 className={styles.otherProjectTitle}>{project.title}</h4>
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-dark-3)', fontSize: '0.875rem' }}>
                <FaGithub size={16} /> View Repository
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      <ImageLightbox 
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={activeProjectImages}
      />
    </section>
  );
}
