'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBasket, Heart, Menu, X, User } from 'lucide-react';
import { useShopStore } from '@/lib/store';
import { useTheme } from '@/context/ThemeContext';
import { SearchModal } from '@/components/SearchModal';
import { Sparkles } from 'lucide-react';

const navLinks = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/sales', label: 'Акции' },
  { href: '/services', label: 'Услуги' },
  { href: '/blog', label: 'Блог' },
  { href: '/about', label: 'О нас' },
  { href: '/contacts', label: 'Контакты' },
];

export function Header() {
  const { theme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = useShopStore((s) => s.getCartCount());
  const favCount = useShopStore((s) => s.favorites.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (theme === 'amicro') {
    return (
      <>
        <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 text-slate-100 font-sans transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 group-hover:border-emerald-400 shadow-sm shadow-emerald-500/10 transition-all">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="font-semibold text-xl tracking-tight text-white flex items-center gap-1.5">
                    Gardenia
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-emerald-400/80 font-medium">Modern Center</span>
                </div>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-full transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSearchOpen(true)}
                  className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-full transition-all text-slate-400 hover:text-slate-200 text-xs font-medium"
                >
                  <Search className="w-4 h-4 text-emerald-400" />
                  <span className="hidden md:inline">Поиск</span>
                  <kbd className="px-1.5 py-0.5 bg-slate-950 border border-slate-800 rounded text-[10px] text-slate-400">⌘K</kbd>
                </button>
                <Link href="/favorites" className="relative p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-full transition-all text-slate-300 hover:text-white hidden sm:flex">
                  <Heart className="w-4 h-4" />
                  {mounted && favCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 font-bold text-[10px] rounded-full flex items-center justify-center">
                      {favCount}
                    </span>
                  )}
                </Link>
                <Link href="/account" className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-full transition-all text-slate-300 hover:text-white hidden sm:flex">
                  <User className="w-4 h-4" />
                </Link>
                <Link href="/cart" className="relative px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs rounded-full transition-all flex items-center gap-1.5 shadow-md shadow-emerald-500/20">
                  <ShoppingBasket className="w-4 h-4" />
                  <span>Корзина</span>
                  {mounted && cartCount > 0 && (
                    <span className="px-1.5 py-0.2 bg-slate-950 text-emerald-400 text-[10px] font-bold rounded-full">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <button
                  className="lg:hidden p-2 bg-slate-900 border border-slate-800 rounded-full text-slate-300"
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Nav */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden border-t border-slate-800/80 overflow-hidden bg-slate-950/95 backdrop-blur-xl"
              >
                <nav className="flex flex-col p-4 gap-1">
                  <button
                    onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
                    className="flex items-center gap-3 px-4 py-3 text-slate-200 hover:bg-slate-900 rounded-xl transition-colors text-sm font-medium"
                  >
                    <Search className="w-4 h-4 text-emerald-400" /> Поиск по магазину
                  </button>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 text-slate-200 hover:bg-slate-900 rounded-xl transition-colors text-sm font-medium"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-paper/80 backdrop-blur-md border-b-[1.5px] border-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="text-moss group-hover:scale-105 transition-transform">
                <path d="M18 32C18 32 6 25 6 14C6 6 12 2 18 2C24 2 30 6 30 14C30 25 18 32 18 32Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                <path d="M18 32V10M18 10C14 14 11 18 11 18M18 10C22 14 25 18 25 18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div>
                <h1 className="font-sketch text-2xl leading-none text-ink">Gardenia</h1>
                <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted font-body">Садовый центр</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 font-sketch text-lg text-ink hover:text-moss transition-colors group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-moss group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-2 hover:bg-ink/5 rounded-sketch-sm transition-colors text-ink-muted"
              >
                <Search className="w-5 h-5 text-ink" />
                <span className="text-sm hidden md:inline">Поиск</span>
                <span className="text-xs font-sketch border border-ink/20 rounded-sketch-sm px-1.5 py-0.5 hidden md:inline">Ctrl K</span>
              </button>
              <Link href="/favorites" className="relative p-2 hover:bg-ink/5 rounded-sketch-sm transition-colors hidden sm:flex">
                <Heart className="w-5 h-5 text-ink" />
                {mounted && favCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-terra text-cream text-xs rounded-full flex items-center justify-center font-sketch border border-ink">
                    {favCount}
                  </span>
                )}
              </Link>
              <Link href="/account" className="p-2 hover:bg-ink/5 rounded-sketch-sm transition-colors hidden sm:flex">
                <User className="w-5 h-5 text-ink" />
              </Link>
              <Link href="/cart" className="relative p-2 hover:bg-ink/5 rounded-sketch-sm transition-colors flex items-center gap-1">
                <ShoppingBasket className="w-5 h-5 text-ink" />
                {mounted && cartCount > 0 && (
                  <span
                    suppressHydrationWarning
                    className="absolute -top-1 -right-1 w-5 h-5 bg-terra text-cream text-xs rounded-full flex items-center justify-center font-sketch border border-ink"
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                className="lg:hidden p-2 hover:bg-ink/5 rounded-sketch-sm transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t-[1.5px] border-ink/10 overflow-hidden bg-paper"
            >
              <nav className="flex flex-col p-4 gap-1">
                <button
                  onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
                  className="flex items-center gap-3 px-4 py-3 font-sketch text-xl text-ink hover:text-moss hover:bg-ink/5 rounded-sketch-sm transition-colors"
                >
                  <Search className="w-5 h-5" /> Поиск
                </button>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 font-sketch text-xl text-ink hover:text-moss hover:bg-ink/5 rounded-sketch-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
