import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { Bot, Code, Database, Server } from 'lucide-react';
import { whatsappUrl } from '@/data/site';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.identity}>
            <span className={styles.portraitWrap}><Image src="/images/profile.jpeg" alt="Rudi Asman Salim" width={120} height={120} className={styles.portrait} /></span>
            <div><p className={styles.name}>Rudi Asman Salim</p><p className={styles.role}>Full-Stack Developer · Indonesia</p></div>
          </div>
          <p className="eyebrow">Website bisnis · Aplikasi web · Integrasi AI</p>
          <h1 className={styles.title}>Website dan aplikasi untuk <span>kebutuhan bisnis Anda.</span></h1>
          <p className={styles.description}>Saya membangun website bisnis, dashboard, dan integrasi AI. Mulai dari kebutuhan Anda, lalu wujudkan menjadi aplikasi yang bisa digunakan.</p>
          <div className="actions">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-primary"><FaWhatsapp aria-hidden="true" /> Diskusikan proyek</a>
            <Link href="/#projects" className="action-secondary">Lihat proyek saya</Link>
          </div>
          <Link href="/for-recruiters" className={styles.recruiterLink} lang="en">Hiring for a remote role? View my developer profile →</Link>
        </div>
        <div className={styles.visual} aria-label="Bidang pengembangan: AI Integration, Full-Stack, API, dan Database">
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
