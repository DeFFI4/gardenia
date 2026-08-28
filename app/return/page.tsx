'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { RotateCcw, ArrowLeft, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function ReturnPage() {
  const { theme } = useTheme();

  return (
    <div className={`py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-200 font-sans min-h-screen' : 'bg-paper text-ink'}`}>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
              theme === 'amicro' ? 'text-emerald-400 hover:text-emerald-300' : 'text-moss hover:text-moss-dark font-sketch text-base'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> На главную
          </Link>
        </div>

        <div className={`p-6 sm:p-8 rounded-3xl border ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/80 backdrop-blur-xl' : 'border-ink/20 bg-cream'}`}>
          <div className="flex items-center gap-3 mb-3">
            <RotateCcw className={`w-8 h-8 ${theme === 'amicro' ? 'text-emerald-400' : 'text-moss'}`} />
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${theme === 'amicro' ? 'text-white' : 'font-serif text-ink'}`}>
              Правила возврата и обмена товаров
            </h1>
          </div>
          <p className={`text-sm ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            Правила возврата и обмена товаров в Садовом центре «Gardenia» составлены в строгом соответствии с Законом РФ от 07.02.1992 № 2300-1 «О защите прав потребителей» и Постановлением Правительства РФ от 31.12.2020 № 2463.
          </p>
        </div>

        <div className={`p-6 sm:p-10 rounded-3xl border space-y-8 leading-relaxed text-sm sm:text-base ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/60 backdrop-blur-xl text-slate-300' : 'border-ink/15 bg-cream/70 text-ink'}`}>
          
          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              1. Возврат товара надлежащего качества (Дистанционный способ продажи)
            </h2>
            <p>
              1.1. В соответствии со ст. 26.1 Закона РФ «О защите прав потребителей», Покупатель вправе отказаться от непродовольственного товара надлежащего качества (не входящего в Перечень исключений) в любое время до его передачи, а после передачи товара — в течение 7 (семи) дней.
            </p>
            <p>
              1.2. Возврат товара надлежащего качества возможен в случае, если сохранены его товарный вид, потребительские свойства, а также документ, подтверждающий факт и условия покупки указанного товара.
            </p>
          </section>

          {/* Legal Exception Notice for Plants and Seeds */}
          <div className={`p-5 rounded-2xl border ${theme === 'amicro' ? 'border-amber-500/30 bg-amber-500/10 text-amber-200' : 'border-terra/30 bg-terra/10 text-terra-dark'}`}>
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <p className="font-bold mb-1">Особенности возврата живых растений и семян (Постановление Правительства РФ № 2463):</p>
                Согласно Перечню непродовольственных товаров надлежащего качества, не подлежащих обмену и возврату, <strong>живые растения (комнатные, садовые, рассада, саженцы) и семена надлежащего качества возврату и обмену не подлежат</strong>.
                Пожалуйста, внимательно осматривайте растения при получении у курьера или в пункте самовывоза!
              </div>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              2. Возврат товара ненадлежащего качества (Претензии по качеству)
            </h2>
            <p>
              2.1. Если вы получили живое растение с явными скрытыми дефектами (болезни растений, повреждения при транспортировке курьером), вы вправе предъявить претензию в течение 24 часов с момента получения.
            </p>
            <p>
              2.2. При обнаружении недостатков у непродовольственных товаров (садовый инвентарь, кашпо, автоматические лейки) Покупатель вправе потребовать замену на аналогичный товар или полный возврат уплаченной денежной суммы.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              3. Порядок возврата денежных средств
            </h2>
            <p>
              3.1. При отказе Покупателя от непродовольственного товара надлежащего качества Продавец возвращает уплаченную денежную сумму не позднее чем через 10 дней со дня предъявления соответствующего требования в Садовом центре (ст. 22 Закона РФ «О защите прав потребителей»).
            </p>
            <p>
              3.2. Возврат средств производится тем же способом, которым была произведена оплата заказа.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
