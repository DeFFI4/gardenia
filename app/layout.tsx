import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ToastProvider';
import { Providers } from '@/components/Providers';
import { CookieConsent } from '@/components/CookieConsent';
import { StoreStatusBanner } from '@/components/StoreStatusBanner';

export const metadata: Metadata = {
  title: 'Gardenia — Садовый центр ИП Трифан Анна Георгиевна',
  description: 'Растения, семена, инструменты и уютные мелочи для вашего сада из нашей 800 м² оранжереи в Омске.',
  keywords: ['садовый центр', 'растения', 'семена', 'саженцы', 'цветы', 'сады', 'Омск'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Patrick+Hand&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/gardenia-fallback.css" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <StoreStatusBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ToastProvider />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
