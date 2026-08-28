'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { FileText, ArrowLeft, CheckCircle2, ShoppingBag } from 'lucide-react';

export default function TermsPage() {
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
            <FileText className={`w-8 h-8 ${theme === 'amicro' ? 'text-emerald-400' : 'text-moss'}`} />
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${theme === 'amicro' ? 'text-white' : 'font-serif text-ink'}`}>
              Публичная оферта и Пользовательское соглашение
            </h1>
          </div>
          <p className={`text-sm ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            Публичное предложение Интернет-магазина «Gardenia» о заключении договора розничной купли-продажи товаров дистанционным способом в соответствии со ст. 435 и ч. 2 ст. 437 Гражданского кодекса Российской Федерации.
          </p>
        </div>

        <div className={`p-6 sm:p-10 rounded-3xl border space-y-8 leading-relaxed text-sm sm:text-base ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/60 backdrop-blur-xl text-slate-300' : 'border-ink/15 bg-cream/70 text-ink'}`}>
          
          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              1. Термины и определения
            </h2>
            <p>
              1.1. <strong>Покупатель</strong> — физическое лицо, имеющее намерение заказать или приобрести либо заказывающее, приобретающее или использующее товары исключительно для личных, семейных, домашних и иных нужд, не связанных с осуществлением предпринимательской деятельности.
            </p>
            <p>
              1.2. <strong>Продавец</strong> — Индивидуальный предприниматель Трифан Анна Георгиевна (ИП Трифан А.Г., Садовый центр «Gardenia», г. Омск, Аллея Ветеранов, 5).
            </p>
            <p>
              1.3. <strong>Интернет-магазин</strong> — официальный сайт Продавца, расположенный по интернет-адресу <span className="font-semibold underline">gardenia.ru</span>, на котором представлены Товары, предлагаемые Продавцом для приобретения.
            </p>
            <p>
              1.4. <strong>Товар</strong> — комнатные и садовые растения, рассада, семена, кашпо, садовый инвентарь и сопутствующие товары, представленные к продаже на Сайте.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              2. Предмет Договора (Оферты)
            </h2>
            <p>
              2.1. Продавец передает, а Покупатель принимает и оплачивает Товары на условиях, предусмотренных настоящей Офертой.
            </p>
            <p>
              2.2. Оформление заказа Товара на сайте означает полное и безоговорочное согласие (акцепт) Покупателя с условиями настоящей Оферты.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              3. Оформление Заказа и Оплата
            </h2>
            <p>
              3.1. Заказ Товара осуществляется Покупателем через Сайт Продавца.
            </p>
            <p>
              3.2. Все цены на Товары указаны в рублях Российской Федерации. Цены включают в себя все применимые налоги.
            </p>
            <p>
              3.3. Предоплата на Сайте не требуется. Оплата Товара производится Покупателем исключительно при получении заказа в Оранжерее «Gardenia» по адресу: г. Омск, Аллея Ветеранов, 5 (наличными денежными средствами или банковской картой через терминал оплаты).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              4. Получение Товара (Только Самовывоз из Оранжереи)
            </h2>
            <p>
              4.1. Доставка сторонними курьерскими или почтовыми службами не осуществляется. Продажа и выдача заказов (живых растений, рассады, семян и сопутствующих товаров) производится исключительно способом Самовывоза из Оранжереи и Садового центра «Gardenia» по адресу: г. Омск, Аллея Ветеранов, 5 (со стороны парка).
            </p>
            <p>
              4.2. Оформленный на Сайте заказ бронируется за Покупателем и подготавливается к выдаче сотрудниками оранжереи в рабочие часы (Пн-Вс: 10:00 – 19:00).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              5. Права и обязанности Сторон
            </h2>
            <p>
              5.1. Продавец обязуется поставить Товар надлежащего качества, соответствующий описанию и санитарно-эпидемиологическим нормам РФ.
            </p>
            <p>
              5.2. Покупатель обязуется своевременно оплатить и принять заказанный Товар.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
