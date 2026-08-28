'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function SketchLeaf({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className={className} style={style}>
      <path
        d="M30 55C30 55 10 45 10 25C10 12 20 5 30 5C40 5 50 12 50 25C50 45 30 55 30 55Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 55V15M30 15C25 20 20 25 20 25M30 15C35 20 40 25 40 25"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SketchFlower({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className={className} style={style}>
      <path
        d="M40 45C40 45 35 35 25 35C15 35 10 42 15 50C20 58 30 55 35 50"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 45C40 45 45 35 55 35C65 35 70 42 65 50C60 58 50 55 45 50"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 45C40 45 40 55 40 65C40 75 45 80 50 75"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 45C40 45 32 52 30 60C28 68 32 75 38 72"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 45C40 45 48 52 50 60C52 68 48 75 42 72"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="40" cy="45" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M40 41V30M36 45H25M44 45H55M38 39L30 32M42 39L50 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SketchPot({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" className={className} style={style}>
      <path
        d="M10 20L15 45H35L40 20H10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
      <path d="M8 20H42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 20C15 20 12 10 25 8C38 10 35 20 35 20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M20 12C20 12 18 5 22 3M25 10C25 10 27 4 30 2" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SketchBranch({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="none" className={className} style={style}>
      <path
        d="M5 35Q30 32 60 20T115 8"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M30 28C30 28 28 18 32 12M32 12C32 12 35 8 38 10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M60 20C60 20 58 10 62 6M62 6C62 6 65 3 68 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M90 14C90 14 88 6 92 3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SketchWateringCan({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="60" height="50" viewBox="0 0 60 50" fill="none" className={className} style={style}>
      <path d="M10 20H40V40H10V20Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      <path d="M40 25H55L58 18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 25C5 25 2 28 5 32C8 36 15 35 20 30" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M15 15V20M20 12V20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <circle cx="58" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function SketchSeparator({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4 my-8", className)}>
      <SketchLeaf className="w-8 h-8 text-moss rotate-[-30deg]" />
      <div className="h-[1.5px] w-24 bg-ink/20 rounded-full" />
      <SketchFlower className="w-10 h-10 text-terra" />
      <div className="h-[1.5px] w-24 bg-ink/20 rounded-full" />
      <SketchLeaf className="w-8 h-8 text-moss rotate-[30deg] scale-x-[-1]" />
    </div>
  );
}

// helper
import { cn } from '@/lib/utils';