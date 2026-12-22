import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { Bot, Code, Database, Server } from 'lucide-react';
import { whatsappUrl } from '@/data/site';
import { heroCopy } from '@/data/hero-copy';
import styles from './HeroSection.module.css';

export function HeroSection({ english = false }: { english?: boolean }) {
  const copy = english ? heroCopy.en : heroCopy.id;
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.identity}>
            <span className={styles.portraitWrap}><Image src="/images/profile.jpeg" alt="Rudi Asman Salim" width={120} height={120} className={styles.portrait} /></span>
            <div><p className={styles.name}>Rudi Asman Salim</p><p className={styles.role}>{copy.role}</p></div>
          </div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 className={styles.title}>{copy.title} <span>{copy.highlight}</span></h1>
          <p className={styles.description}>{copy.description}</p>
          <div className="actions">
            <a href={`${whatsappUrl}?text=${encodeURIComponent(english ? 'Hi Rudi, I would like to discuss a website or web application project.' : 'Halo Rudi, saya ingin diskusi tentang proyek website atau aplikasi web.')}`} target="_blank" rel="noopener noreferrer" className="action-primary"><FaWhatsapp aria-hidden="true" /> {copy.cta}</a>
            <Link href={english ? '/en#projects' : '/#projects'} className="action-secondary">{copy.projects}</Link>
          </div>
          <Link href={english ? '/en/for-recruiters' : '/for-recruiters'} className={styles.recruiterLink}>{copy.recruiter}</Link>
        </div>
        <div className={styles.visual} aria-label={english ? 'Development areas: AI integration, full-stack, APIs, and databases' : 'Bidang pengembangan: integrasi AI, full-stack, API, dan database'}>
          <div className={styles.visualGlow} aria-hidden="true" />
          <div className={`${styles.glassCard} ${styles.card1}`}>
            <div className={styles.cardHeading}><Bot size={24} aria-hidden="true" /><span>AI Integration</span></div>
            <div className={styles.codeLine} /><div className={`${styles.codeLine} ${styles.shortLine}`} />
          </div>
          <div className={`${styles.glassCard} ${styles.card2}`}>
            <div className={styles.cardHeading}><Code size={24} aria-hidden="true" /><span>Full-Stack</span></div>
            <div className={`${styles.codeLine} ${styles.orangeLine}`} /><div className={`${styles.codeLine} ${styles.shortLine}`} />
          </div>
          <div className={`${styles.glassCard} ${styles.card3}`}>
            <div className={styles.cardHeading}><Server size={24} aria-hidden="true" /><span>API</span></div>
            <div className={`${styles.codeLine} ${styles.greenLine}`} /><div className={`${styles.codeLine} ${styles.shortLine}`} />
          </div>
          <div className={`${styles.glassCard} ${styles.card4}`}>
            <div className={styles.cardHeading}><Database size={24} aria-hidden="true" /><span>Database</span></div>
            <div className={styles.codeLine} /><div className={`${styles.codeLine} ${styles.greenLine}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
