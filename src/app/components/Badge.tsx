import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'neutral' | 'success';
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'neutral', size = 'md' }: BadgeProps) {
  const baseClasses = 'inline-flex items-center rounded-md font-medium';
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm'
  };
  
  const variantClasses = {
    primary: 'bg-[var(--primary-100)] text-[var(--primary-600)] border border-[var(--primary-400)]',
    secondary: 'bg-[var(--primary-50)] text-[var(--primary-500)] border border-[var(--primary-200)]',
    neutral: 'bg-[var(--gray-50)] text-[var(--gray-600)] border border-[var(--gray-200)]',
    success: 'bg-[var(--primary-200)] text-[var(--primary-700)] border border-[var(--primary-400)]'
  };
  
  return (
    <span className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
}
