"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import { whatsappUrl } from '@/data/site';
import { LanguageSwitcher } from './LanguageSwitcher';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Beranda', href: '/#home' },
  { name: 'Proyek', href: '/#projects' },
  { name: 'Layanan', href: '/#services' },
  { name: 'Tentang', href: '/#about' },
  { name: 'Untuk recruiter', href: '/for-recruiters' },
];

export function Navbar() {
  const pathname = usePathname();
  const english = pathname === '/en' || pathname.startsWith('/en/');
  const localizedLinks = navLinks.map((link, index) => ({
    ...link,
    name: english ? ['Home', 'Projects', 'Services', 'About', 'For recruiters'][index] : link.name,
    href: english ? (index === 0 ? '/en#home' : index === 4 ? '/en/for-recruiters' : `/en#${['home', 'projects', 'services', 'about'][index]}`) : link.href,
  }));
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href={english ? '/en#home' : '/#home'} className={styles.logo}>
          Rudi<span>.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {localizedLinks.map((link) => (
            <Link key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
            </Link>
          ))}
          <LanguageSwitcher />
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-primary">{english ? 'Discuss a project' : 'Diskusi proyek'}</a>
        </nav>

        {/* Mobile Menu Toggle */}
          <button
          className={styles.mobileMenuBtn}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? (english ? 'Close menu' : 'Tutup menu') : (english ? 'Open menu' : 'Buka menu')}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            id="mobile-navigation"
            className={styles.mobileNav}
          >
            {localizedLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={styles.navLink}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <LanguageSwitcher />
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-primary" onClick={() => setIsMobileMenuOpen(false)}>{english ? 'Discuss a project' : 'Diskusi proyek'}</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
