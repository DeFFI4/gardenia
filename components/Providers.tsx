'use client';

import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from '@/context/ThemeContext';
import { StoreSettingsProvider } from '@/context/StoreSettingsContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <StoreSettingsProvider>{children}</StoreSettingsProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
