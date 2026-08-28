'use client';

import { useState } from 'react';
import { SketchCard } from '@/components/sketch/SketchCard';
import { MapPin, Loader2 } from 'lucide-react';

export function YandexMap() {
  const [loaded, setLoaded] = useState(false);

  // Координаты Москвы, Садовая улица (примерные)
  const lat = 55.0416;
  const lng = 73.2034;

  // Yandex Maps embed URL
  const mapUrl = `https://yandex.ru/map-widget/v1/?ll=${lng}%2C${lat}&z=16&pt=${lng}%2C${lat}~pm2rdl`;

  return (
    <SketchCard hover={false} className="overflow-hidden">
      <div className="relative aspect-video w-full bg-paper">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-ink-muted">
            <Loader2 className="w-8 h-8 animate-spin mb-2" />
            <span className="font-sketch text-sm">Загружаем карту...</span>
          </div>
        )}
        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          allowFullScreen
          className="absolute inset-0 border-0"
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className="p-4 flex items-center gap-3 border-t border-ink/10">
        <MapPin className="w-5 h-5 text-moss shrink-0" />
        <div>
          <p className="text-sm text-ink font-medium">Gardenia</p>
          <p className="text-xs text-ink-muted">г. Омск, Аллея Ветеранов, 5</p>
        </div>
      </div>
    </SketchCard>
  );
}
