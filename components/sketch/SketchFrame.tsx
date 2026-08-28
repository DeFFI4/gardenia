'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface SketchFrameProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function SketchFrame({ children, className, size = 'md' }: SketchFrameProps) {
  const radius = {
    sm: '2px 125px 3px 15px / 125px 5px 115px 5px',
    md: '2px 255px 3px 25px / 255px 5px 225px 5px',
    lg: '3px 265px 7px 25px / 265px 7px 235px 7px',
  };

  return (
    <div
      className={cn('relative p-[1.5px] bg-ink', className)}
      style={{ borderRadius: radius[size] }}
    >
      <div
        className="bg-cream w-full h-full relative"
        style={{ borderRadius: radius[size] }}
      >
        {children}
      </div>
    </div>
  );
}