import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
  const variantClass = styles[variant];
  const combinedClasses = `${styles.badge} ${variantClass} ${className}`.trim();
  
  return (
    <span className={combinedClasses}>
      {children}
    </span>
  );
}
