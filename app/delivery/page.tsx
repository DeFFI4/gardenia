import { Metadata } from 'next';
import { SketchCard } from '@/components/sketch/SketchCard';
import { MapPin, CreditCard, ShieldCheck, Clock, AlertTriangle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Самовывоз и оплата — Gardenia',
  description: 'Самовывоз из садового центра Gardenia в Омске. Оплата картой, наличными или переводом. Бережная упаковка растений.',
  keywords: ['самовывоз омск', 'оплата', 'садовый центр', 'растения омск'],
};

export default function DeliveryPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">Самовывоз и оплата</h1>
        <p className="text-ink-light text-lg">
          Приходите лично — мы подготовим ваш заказ и угостим чаем в оранжерее
        </p>
      </div>

      {/* Pickup info */}
      <div className="space-y-6 mb-16">
        <h2 className="font-sketch text-2xl text-ink">Как забрать заказ</h2>

        <SketchCard hover={false} className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-sketch text-xl text-ink mb-1">Самовывоз из Gardenia</h3>
              <p className="text-ink-light text-sm mb-3">
                Заказ собираем в течение 2–4 часов в будни, 4–6 часов в выходные. 
                Когда всё будет готово — позвоним или напишем. Можно приехать и выбрать 
                растения прямо на месте — покажем, расскажем, подскажем.
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="px-3 py-1.5 bg-moss/10 text-moss-dark rounded-sketch-sm font-sketch border border-moss/20">
                  Бесплатно
                </span>
                <span className="px-3 py-1 bg-paper text-ink rounded-sketch-sm font-sketch border border-ink/20">
                  г. Омск, Аллея Ветеранов, 5
                </span>
                <span className="px-3 py-1 bg-paper text-ink rounded-sketch-sm font-sketch border border-ink/20">
                  Пн–Пт 10:00–19:00
                </span>
                <span className="px-3 py-1 bg-paper text-ink rounded-sketch-sm font-sketch border border-ink/20">
                  Сб–Вс 10:00–19:00
                </span>
              </div>
              <p className="text-ink-muted text-sm mt-3">
                Въезд со стороны парка — парковка бесплатная для наших гостей
              </p>
            </div>
          </div>
        </SketchCard>
      </div>

      {/* Payment */}
      <div className="space-y-6 mb-16">
        <h2 className="font-sketch text-2xl text-ink">Способы оплаты</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <SketchCard hover={false} className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sketch text-xl text-ink">Картой на сайте</h3>
                <p className="text-ink-light text-sm mt-1">Visa, Mastercard, МИР</p>
              </div>
            </div>
          </SketchCard>

          <SketchCard hover={false} className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sketch text-xl text-ink">Картой при получении</h3>
                <p className="text-ink-light text-sm mt-1">Терминал у кассы</p>
              </div>
            </div>
          </SketchCard>

          <SketchCard hover={false} className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sketch text-xl text-ink">Наличными</h3>
                <p className="text-ink-light text-sm mt-1">При самовывозе</p>
              </div>
            </div>
          </SketchCard>

          <SketchCard hover={false} className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-moss/10 rounded-sketch-sm flex items-center justify-center text-moss shrink-0">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-sketch text-xl text-ink">СБП (по QR-коду)</h3>
                <p className="text-ink-light text-sm mt-1">Быстро, без комиссии</p>
              </div>
            </div>
          </SketchCard>
        </div>
      </div>

      {/* Packaging */}
      <SketchCard hover={false} className="p-8 mb-16">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-terra/10 rounded-sketch-sm flex items-center justify-center text-terra shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-sketch text-2xl text-ink mb-3">Упаковка для самовывоза</h3>
            <p className="text-ink-light leading-relaxed mb-4">
              Каждое растение упаковываем так, чтобы оно доехало до дома целым. 
              Горшки фиксируем в картонных коробках, листья оборачиваем мягкой бумагой, 
              стволы мелких деревьев подвязываем. Крупные растения — в индивидуальных 
              контейнерах. Упаковка бесплатна.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Картонные коробки', 'Крафт-бумага', 'Мох для фиксации', 'Пузырчатая плёнка', 'Корзины для переноски'].map((item) => (
                <span key={item} className="px-3 py-1.5 bg-paper border border-ink/15 rounded-sketch-sm text-sm text-ink-light font-sketch">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SketchCard>

      {/* Important */}
      <div className="bg-terra/5 border-[1.5px] border-terra/20 rounded-sketch p-6 flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-terra shrink-0 mt-0.5" />
        <div>
          <h3 className="font-sketch text-xl text-ink mb-2">Важно знать</h3>
          <ul className="space-y-2 text-ink-light text-sm">
            <li>• Заказ храним 3 дня после готовности — потом отменяем с возвратом средств</li>
            <li>• Если растение вам не понравилось на месте — можно поменять на аналогичное без доплаты</li>
            <li>• При возврате живых растений в течение 14 дней — сохраните чек и товарный вид</li>
            <li>• Для крупных растений (от 1 м) рекомендуем приезжать на машине или такси</li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 font-sketch text-xl text-moss hover:text-moss-dark transition-colors border-b-2 border-moss/30 hover:border-moss pb-1"
        >
          Перейти в каталог <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
