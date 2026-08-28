'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface SketchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'moss' | 'terra' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function SketchButton({
  variant = 'moss',
  size = 'md',
  children,
  className,
  ...props
}: SketchButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-base',
    md: 'px-6 py-3 text-lg',
    lg: 'px-8 py-4 text-xl',
  };

  const variantClasses = {
    moss: 'bg-moss text-cream hover:bg-moss-light',
    terra: 'bg-terra text-cream hover:bg-terra-light',
    ghost: 'bg-transparent text-ink border-2 border-ink hover:bg-ink/5',
  };

  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center gap-2 font-sketch',
        'border-2 border-ink',
        'rounded-sketch',
        'shadow-sketch hover:shadow-sketch-hover',
        'transition-all duration-200 ease-out',
        'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:-rotate-[0.5deg]',
        'active:translate-x-0.5 active:translate-y-0.5 active:rotate-[0.5deg]',
        'disabled:opacity-50 disabled:pointer-events-none',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
