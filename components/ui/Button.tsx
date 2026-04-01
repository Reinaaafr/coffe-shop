import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '', 
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:no-line disabled:opacity-50";
  
  const variants = {
    primary: "bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-container)] shadow-[0_20px_40px_rgba(27,28,26,0.05)]",
    secondary: "bg-transparent text-[var(--color-primary)] border border-[var(--color-outline-variant)] hover:bg-[var(--color-surface-container-low)] border-opacity-15",
    ghost: "bg-transparent text-[var(--color-primary)] border border-white hover:bg-white hover:text-[var(--color-primary)]",
    tertiary: "bg-transparent text-[var(--color-on-surface)] underline decoration-transparent hover:decoration-[var(--color-primary)] underline-offset-4"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
