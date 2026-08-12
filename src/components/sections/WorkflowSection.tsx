"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Sparkles, Bot } from 'lucide-react';
import styles from './WorkflowSection.module.css';

const timelineSteps = [
  'Problem Definition & Requirements',
  'Solution Design & Architecture',
  'UI / UX & Prototyping',
  'Frontend Development',
  'Backend & API Development',
  'Database Modeling',
  'AI Integration',
  'Testing & Refinement',
  'Deployment & Monitoring'
];

export function WorkflowSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section id="workflow" className={`section ${styles.workflow}`}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="section-title">Development Workflow</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            How I approach building intelligent applications from start to finish.
          </p>
        </motion.div>

        <motion.div 
          className={styles.aiPhilosophy}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h3 className={styles.aiTitle}>
            <BrainCircuit size={28} /> AI-Assisted Development
          </h3>
          <p className={styles.aiText}>
            AI is part of my development workflow. I use AI tools to explore technical solutions, debug problems, improve code, build UI components, integrate APIs, and accelerate development—while carefully reviewing, testing, and understanding the final implementation.
          </p>
          <div className={styles.aiTools}>
            <span className={styles.toolBadge}><Sparkles size={16} color="var(--accent-orange-main)" /> Claude Opus</span>
            <span className={styles.toolBadge}><Sparkles size={16} color="var(--accent-orange-main)" /> Google Gemini</span>
            <span className={styles.toolBadge}><Bot size={16} color="var(--theme-primary)" /> Blackbox AI</span>
            <span className={styles.toolBadge}><Bot size={16} color="var(--theme-primary)" /> Antigravity</span>
          </div>
        </motion.div>

        <div className={styles.timeline}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {timelineSteps.map((step, index) => (
              <motion.div key={index} className={styles.timelineItem} variants={itemVariants}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineTitle}>{step}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
