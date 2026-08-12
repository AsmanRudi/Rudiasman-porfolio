"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Server, Database, Bot, Wrench } from 'lucide-react';
import styles from './TechStackSection.module.css';

const techCategories = [
  {
    title: 'Languages',
    icon: <Code size={24} />,
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL']
  },
  {
    title: 'Frontend',
    icon: <Layout size={24} />,
    items: ['Next.js', 'React', 'TypeScript']
  },
  {
    title: 'Backend',
    icon: <Server size={24} />,
    items: ['Node.js', 'Express', 'FastAPI', 'REST API']
  },
  {
    title: 'Database',
    icon: <Database size={24} />,
    items: ['PostgreSQL', 'Prisma']
  },
  {
    title: 'AI & Machine Learning',
    icon: <Bot size={24} />,
    items: ['Google Gemini API', 'LLM Integration', 'AI Applications']
  },
  {
    title: 'DevOps & Tools',
    icon: <Wrench size={24} />,
    items: ['Docker', 'Docker Compose', 'Git', 'GitHub']
  }
];

export function TechStackSection() {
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
    <section id="skills" className={`section ${styles.techStack}`}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            The tools and technologies I use to build robust and scalable applications.
          </p>
        </motion.div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {techCategories.map((category, index) => (
            <motion.div key={index} className={styles.categoryCard} variants={itemVariants}>
              <h3 className={styles.categoryTitle}>
                {category.icon}
                {category.title}
              </h3>
              <div className={styles.techList}>
                {category.items.map((item, i) => (
                  <div key={i} className={styles.techItem}>
                    <div className={styles.techIcon}>
                      {/* Simple dot for list items to keep it clean, as specific branded icons require extra SVGs */}
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--theme-primary)' }}></span>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
