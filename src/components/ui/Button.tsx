import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className, ...props }: ButtonProps) {
  const variantClass = styles[variant];
  const combinedClasses = `${styles.btn} ${variantClass} ${className || ''}`.trim();
  
  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
