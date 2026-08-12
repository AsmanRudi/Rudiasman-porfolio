"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Layers, Server, Database, Code2, Cpu } from 'lucide-react';
import styles from './AboutSection.module.css';

const highlights = [
  {
    title: 'AI Applications',
    icon: <Brain size={24} />,
    hasAccent: true
  },
  {
    title: 'Full-Stack Development',
    icon: <Layers size={24} />,
    hasAccent: false
  },
  {
    title: 'Backend Architecture',
    icon: <Server size={24} />,
    hasAccent: false
  },
  {
    title: 'API Integration',
    icon: <Code2 size={24} />,
    hasAccent: false
  },
  {
    title: 'Database Design',
    icon: <Database size={24} />,
    hasAccent: false
  },
  {
    title: 'Automation',
    icon: <Cpu size={24} />,
    hasAccent: true
  }
];

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.intro}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.title}>About Me</div>
          <h2 className={styles.heading}>Building intelligent digital experiences.</h2>
          <p className={styles.text}>
            I am a Full-Stack Developer specializing in building modern web applications enhanced with Artificial Intelligence. My focus lies in designing end-to-end solutions, from responsive user interfaces to robust backend architectures and seamless database integrations.
          </p>
          <p className={styles.text}>
            I have extensive experience developing AI-powered applications, business management systems, and automated workflows. By integrating REST APIs and cutting-edge LLMs, I deliver practical applications that solve real-world business challenges.
          </p>
        </motion.div>

        <motion.div 
          className={styles.highlights}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {highlights.map((item, index) => (
            <motion.div key={index} className={styles.highlightCard} variants={itemVariants}>
              <div className={styles.iconWrapper}>
                {item.icon}
                {item.hasAccent && <div className={styles.accentDot}></div>}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
