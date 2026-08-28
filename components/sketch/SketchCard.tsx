'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface SketchCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function SketchCard({ children, className, hover = true, onClick }: SketchCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-cream border-[1.5px] border-ink rounded-sketch shadow-sketch',
        hover && 'hover:shadow-sketch-hover transition-all duration-300 hover:-translate-y-1 hover:-rotate-[0.3deg]',
        className
      )}
    >
      {children}
    </div>
  );
}
