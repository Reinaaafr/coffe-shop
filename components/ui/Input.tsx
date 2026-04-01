import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-xs font-bold uppercase tracking-widest text-[var(--color-on-surface)]">
        {label}
      </label>
      <input 
        className="w-full bg-[var(--color-surface-container-low)] text-base p-4 rounded-xl focus:bg-[var(--color-surface-container-lowest)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all duration-300 no-line"
        {...props}
      />
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function Textarea({ label, className = '', ...props }: TextareaProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-xs font-bold uppercase tracking-widest text-[var(--color-on-surface)]">
        {label}
      </label>
      <textarea 
        className="w-full bg-[var(--color-surface-container-low)] text-base p-4 rounded-xl focus:bg-[var(--color-surface-container-lowest)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all duration-300 no-line min-h-[150px] resize-y"
        {...props}
      />
    </div>
  );
}
