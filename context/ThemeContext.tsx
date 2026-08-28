'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type SiteTheme = 'sketch' | 'amicro';

interface ThemeContextType {
  theme: SiteTheme;
  setTheme: (theme: SiteTheme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'sketch',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SiteTheme>('sketch');

  useEffect(() => {
    const saved = localStorage.getItem('gardenia_theme') as SiteTheme;
    if (saved === 'sketch' || saved === 'amicro') {
      setThemeState(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'sketch');
    }
  }, []);

  const setTheme = (newTheme: SiteTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('gardenia_theme', newTheme);
    document.cookie = `gardenia_theme=${newTheme}; path=/; max-age=31536000`;
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
