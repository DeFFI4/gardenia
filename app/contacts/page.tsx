import { Metadata } from 'next';
import { SketchCard } from '@/components/sketch/SketchCard';
import { ContactForm } from '@/components/ContactForm';
import { YandexMap } from '@/components/YandexMap';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Контакты — Gardenia',
  description: 'Адрес, телефон, часы работы и форма обратной связи садового центра Gardenia. г. Омск, Аллея Ветеранов, 5.',
  keywords: ['садовый центр омск', 'адрес', 'телефон', 'часы работы'],
};

export default function ContactsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">Контакты</h1>
        <p className="text-ink-light text-lg max-w-2xl mx-auto">
          Приходите за растениями и оставайтесь за чаем. Мы всегда рады гостям.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Info */}
        <div className="space-y-6">
          <SketchCard hover={false} className="p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-sketch text-xl text-ink mb-1">Адрес</h3>
                  <p className="text-ink-light">г. Омск, Аллея Ветеранов, 5</p>
                </div>
              </div>

              <div className="h-px bg-ink/10" />

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-sketch text-xl text-ink mb-1">Телефон</h3>
                  <a href="tel:+79131408080" className="text-ink-light hover:text-moss transition-colors">
                    +7‒913‒140‒80‒80                  </a>
                  <p className="text-sm text-ink-muted">Если не ответили — мы на улице с лейкой</p>
                </div>
              </div>

              <div className="h-px bg-ink/10" />

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-sketch text-xl text-ink mb-1">Email</h3>
                  <a href="mailto:hello@gardenia.ru" className="text-ink-light hover:text-moss transition-colors">
                    hello@gardenia.ru
                  </a>
                  <p className="text-sm text-ink-muted">Отвечаем в течение дня</p>
                </div>
              </div>

              <div className="h-px bg-ink/10" />

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-sketch text-xl text-ink mb-1">Часы работы</h3>
                  <div className="text-ink-light space-y-1">
                    <p>Пн–Вс: 10:00 — 19:00</p>
                    <p className="text-sm text-ink-muted">В сезон рассады — можем работать дольше</p>
                  </div>
                </div>
              </div>
            </div>
          </SketchCard>

          <YandexMap />
        </div>

        <SketchCard hover={false} className="p-8">
          <h2 className="font-sketch text-2xl text-ink mb-2">Напишите нам</h2>
          <p className="text-ink-light text-sm mb-6">Задайте вопрос, оставьте отзыв или просто поздоровайтесь</p>
          <ContactForm />
        </SketchCard>
      </div>
    </div>
  );
}
