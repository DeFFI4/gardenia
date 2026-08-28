'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface StoreSettings {
  isSiteClosed: boolean;
  siteClosedMessage: string;
  isOrdersPaused: boolean;
  ordersPausedMessage: string;
  isAnnouncementActive: boolean;
  seasonalAnnouncement: string;
}

const DEFAULT_SETTINGS: StoreSettings = {
  isSiteClosed: false,
  siteClosedMessage: 'Уважаемые садоводы! Оранжерея «Gardenia» закрыта на зимний период. Ждем вас весной с новой коллекцией растений! 🌿',
  isOrdersPaused: false,
  ordersPausedMessage: 'Приём новых заказов временно приостановлен. Вы можете просматривать каталог и добавлять товары в Избранное.',
  isAnnouncementActive: true,
  seasonalAnnouncement: '🌸 Открытие весеннего сезона в оранжерее «Gardenia»! Выбирайте растения онлайн и забирайте самовывозом на Аллее Ветеранов, 5.',
};

interface StoreSettingsContextType {
  settings: StoreSettings;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
  resetSettings: () => void;
}

const StoreSettingsContext = createContext<StoreSettingsContextType | undefined>(undefined);

export function StoreSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gardenia_store_settings');
      if (saved) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
      }
    } catch {
      // Ignore
    }
    setMounted(true);
  }, []);

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem('gardenia_store_settings', JSON.stringify(updated));
        document.cookie = `gardenia_store_settings=${encodeURIComponent(JSON.stringify(updated))}; path=/; max-age=31536000`;
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.removeItem('gardenia_store_settings');
    } catch {
      // Ignore
    }
  };

  return (
    <StoreSettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettings() {
  const context = useContext(StoreSettingsContext);
  if (!context) {
    throw new Error('useStoreSettings must be used within a StoreSettingsProvider');
  }
  return context;
}
