import React from 'react';
import Link from 'next/link';

import styles from './Footer.module.css';

export function Footer() {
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
          <Link href="/#services" className={styles.link}>Layanan</Link>
          <Link href="/for-recruiters" className={styles.link}>For recruiters</Link>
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
          &copy; {displayYear} Rudi Asman Salim. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
