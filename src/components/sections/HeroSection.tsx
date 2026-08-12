"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Bot, Database, Server } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import styles from './HeroSection.module.css';
import { Button } from '../ui/Button';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className={styles.profileInlineContainer}
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              duration: 0.8 
            }}
          >
            <div className={styles.profileImageWrapper}>
              <Image 
                src="/images/profile.jpeg" 
                alt="Rudi Asman Salim" 
                width={120} 
                height={120} 
                className={styles.profileImageInline}
                priority
              />
            </div>
            <div className={styles.profileDecorativeRing}></div>
          </motion.div>

          <motion.div 
            className={styles.badge}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.badgeDot}></span>
            Open to Remote Opportunities
          </motion.div>

          <h1 className={styles.title}>
            Hi, I'm Rudi Asman Salim.<br />
            <span>AI & Full-Stack</span> Developer
          </h1>

          <p className={styles.description}>
            Based in Indonesia, I build practical web applications that combine modern full-stack technologies with AI.
          </p>

          <div className={styles.actions}>
            <Link href="#projects">
              <Button variant="primary">View My Projects</Button>
            </Link>
            <Link href="#contact">
              <Button variant="secondary">Let's Connect</Button>
            </Link>
          </div>

          <div className={styles.social}>
            <a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/rudiasmansalim/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <FaLinkedin size={24} />
            </a>
            <a href="https://wa.me/6282388587200" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
              <FaWhatsapp size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.abstractNode1}></div>
          <div className={styles.abstractNode2}></div>

          <div className={`${styles.glassCard} ${styles.card1}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Bot size={24} color="var(--theme-primary)" />
              <span style={{ fontWeight: 600, color: 'var(--text-dark-1)' }}>AI Integration</span>
            </div>
            <div className={styles.codeLine} style={{ width: '100%' }}></div>
            <div className={styles.codeLine} style={{ width: '80%' }}></div>
          </div>

          <div className={`${styles.glassCard} ${styles.card2}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Code size={20} color="var(--text-dark-1)" />
              <span style={{ fontWeight: 600, color: 'var(--text-dark-1)' }}>Full-Stack</span>
            </div>
            <div className={`${styles.codeLine} ${styles.orange}`}></div>
            <div className={styles.codeLine} style={{ width: '70%' }}></div>
          </div>

          <div className={`${styles.glassCard} ${styles.card3}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Server size={20} color="var(--theme-primary)" />
              <span style={{ fontWeight: 600, color: 'var(--text-dark-1)' }}>API</span>
            </div>
            <div className={`${styles.codeLine} ${styles.emerald}`}></div>
            <div className={styles.codeLine} style={{ width: '60%' }}></div>
          </div>

          <div className={`${styles.glassCard} ${styles.card4}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Database size={20} color="var(--accent-orange-main)" />
              <span style={{ fontWeight: 600, color: 'var(--text-dark-1)' }}>Database</span>
            </div>
            <div className={styles.codeLine} style={{ width: '90%' }}></div>
            <div className={`${styles.codeLine} ${styles.emerald}`}></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
