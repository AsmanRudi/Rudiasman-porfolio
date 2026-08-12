"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import styles from './GithubSection.module.css';
import { Button } from '../ui/Button';

export function GithubSection() {
  return (
    <section className={styles.githubSection}>
      <div className={styles.githubIconBg}>
        <FaGithub size={400} />
      </div>
      
      <div className={`container ${styles.container}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className={styles.title}>Explore My Work</h2>
          <p className={styles.description}>
            Explore my projects, source code, technical experiments, and ongoing development work.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
        >
          <a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" className={styles.buttonOverride}>
              <FaGithub size={20} /> View GitHub
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
