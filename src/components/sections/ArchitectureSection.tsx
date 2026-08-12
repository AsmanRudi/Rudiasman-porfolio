"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layout, Server, Database, Bot, Cloud, Cpu, ArrowDown } from 'lucide-react';
import styles from './ArchitectureSection.module.css';
import useWindowSize from '@/hooks/useWindowSize';

const fullStackNodes = [
  { label: 'Frontend', icon: <Layout size={24} /> },
  { label: 'REST API', icon: <Cloud size={24} /> },
  { label: 'Backend', icon: <Server size={24} /> },
  { label: 'Service Layer', icon: <Cpu size={24} /> },
  { label: 'Database', icon: <Database size={24} /> }
];

const aiNodes = [
  { label: 'Frontend', icon: <Layout size={24} /> },
  { label: 'Backend API', icon: <Server size={24} /> },
  { label: 'AI Service', icon: <Cpu size={24} />, isAccent: true },
  { label: 'Google Gemini', icon: <Bot size={24} />, isAccent: true },
  { label: 'AI Response', icon: <Cloud size={24} />, isAccent: true }
];

export function ArchitectureSection() {
  const { width } = useWindowSize();
  const isMobile = width ? width <= 1024 : false;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const nodeVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="architecture" className={`section ${styles.architecture}`}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">How I Build</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Structured, scalable, and intelligent architectures.
          </p>
        </motion.div>

        <div className={styles.flows}>
          {/* Full Stack Flow */}
          <div className={styles.flowContainer}>
            <h3 className={styles.flowTitle}>Full-Stack Architecture</h3>
            <motion.div 
              className={styles.flowDiagram}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {fullStackNodes.map((node, i) => (
                <React.Fragment key={`fs-${i}`}>
                  <motion.div className={styles.node} variants={nodeVariants}>
                    {node.icon}
                    <span>{node.label}</span>
                  </motion.div>
                  {i < fullStackNodes.length - 1 && (
                    <motion.div className={styles.arrow} variants={nodeVariants}>
                      {isMobile ? <ArrowDown size={24} /> : <ArrowRight size={24} />}
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* AI Workflow */}
          <div className={styles.flowContainer}>
            <h3 className={styles.flowTitle}>AI Workflow Integration</h3>
            <motion.div 
              className={styles.flowDiagram}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {aiNodes.map((node, i) => (
                <React.Fragment key={`ai-${i}`}>
                  <motion.div className={`${styles.node} ${node.isAccent ? styles.accent : ''}`} variants={nodeVariants}>
                    {node.icon}
                    <span>{node.label}</span>
                  </motion.div>
                  {i < aiNodes.length - 1 && (
                    <motion.div className={styles.arrow} variants={nodeVariants}>
                      {isMobile ? <ArrowDown size={24} /> : <ArrowRight size={24} />}
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
