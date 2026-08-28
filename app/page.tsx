'use client';

import { useTheme } from '@/context/ThemeContext';
import { Hero } from '@/components/sections/Hero';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { Seasonal } from '@/components/sections/Seasonal';
import { Benefits } from '@/components/sections/Benefits';
import { Gallery } from '@/components/sections/Gallery';
import { Reviews } from '@/components/sections/Reviews';
import { SketchSeparator } from '@/components/sketch/SketchLeaf';

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <div className={`space-y-8 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-100 min-h-screen font-sans' : ''}`}>
      <Hero />
      
      {theme === 'sketch' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SketchSeparator />
        </div>
      )}
      
      <FeaturedProducts />
      <Seasonal />
      
      {theme === 'sketch' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SketchSeparator />
        </div>
      )}
      
      <Benefits />
      <Gallery />
      
      {theme === 'sketch' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SketchSeparator />
        </div>
      )}
      
      <Reviews />
    </div>
  );
}