"use client";

import React from 'react';
import styles from './BackgroundEffects.module.css';

export function BackgroundEffects() {
  return (
    <div className={styles.bgContainer}>
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />
      <div className={styles.gridOverlay} />
    </div>
  );
}
