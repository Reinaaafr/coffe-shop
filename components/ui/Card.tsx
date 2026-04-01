import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'elevated' | 'flat';
}

export function Card({ children, className = '', variant = 'elevated' }: CardProps) {
  // Nested tonal layers rather than drop shadows
  const baseStyles = "rounded-2xl transition-all duration-500 overflow-hidden";
  
  const variants = {
    elevated: "bg-[var(--color-surface-container-lowest)]",
    flat: "bg-[var(--color-surface-container-low)]"
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}
