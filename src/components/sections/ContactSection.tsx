"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import styles from './ContactSection.module.css';
import { Button } from '../ui/Button';

export function ContactSection() {
  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <motion.div 
        className={`container ${styles.container}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className={styles.title}>Have a project in mind?</h2>
        <p className={styles.description}>
          I&apos;m open to remote opportunities, freelance projects, and collaborations involving AI, automation, and full-stack development.
        </p>

        <div className={styles.contactInfo}>
          <a href="mailto:rudydanjer@gmail.com" className={styles.contactLink}>
            <Mail size={24} /> rudydanjer@gmail.com
          </a>
          <a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
            <FaGithub size={24} /> AsmanRudi
          </a>
          <a href="https://www.linkedin.com/in/rudiasmansalim/" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
            <FaLinkedin size={24} /> rudiasmansalim
          </a>
          <a href="https://wa.me/6282388587200" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
            <FaWhatsapp size={24} /> +62 823 8858 7200
          </a>
        </div>

        <a href="mailto:rudydanjer@gmail.com">
          <Button variant="primary">Let&apos;s Work Together</Button>
        </a>
      </motion.div>
    </section>
  );
}
