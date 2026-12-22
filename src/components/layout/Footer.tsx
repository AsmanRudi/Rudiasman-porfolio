"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from './Footer.module.css';

export function Footer() {
  const pathname = usePathname();
  const english = pathname === '/en' || pathname.startsWith('/en/');
  const currentYear = new Date().getFullYear();
  // Based on user prompt, copyright year is 2026.
  const displayYear = currentYear >= 2026 ? currentYear : 2026;

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>Rudi<span>.</span></div>
          <div className={styles.role}>AI & Full-Stack Developer</div>
        </div>
        
        <div className={styles.links}>
          <Link href={english ? '/en#services' : '/#services'} className={styles.link}>{english ? 'Services' : 'Layanan'}</Link>
          <Link href={english ? '/en/for-recruiters' : '/for-recruiters'} className={styles.link}>{english ? 'For recruiters' : 'Untuk recruiter'}</Link>
          <a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className={styles.link}>
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/rudiasmansalim/" target="_blank" rel="noopener noreferrer" className={styles.link}>
            LinkedIn
          </a>
          <a href="mailto:rudydanjer@gmail.com" className={styles.link}>
            Email
          </a>
        </div>

        <div className={styles.copyright}>
          &copy; {displayYear} Rudi Asman Salim. {english ? 'All rights reserved.' : 'Seluruh hak cipta dilindungi.'}
        </div>
      </div>
    </footer>
  );
}
