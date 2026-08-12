import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'accent';
}

export function Card({ children, className = '', variant = 'default' }: CardProps) {
  const variantClass = variant !== 'default' ? styles[variant] : '';
  const combinedClasses = `${styles.card} ${variantClass} ${className}`.trim();
  
  return (
    <div className={combinedClasses}>
      {children}
    </div>
  );
}
