'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { ShieldCheck, FileText, ArrowLeft, Lock, CheckCircle2 } from 'lucide-react';

export default function PrivacyPage() {
  const { theme } = useTheme();

  return (
    <div className={`py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-200 font-sans min-h-screen' : 'bg-paper text-ink'}`}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Navigation back */}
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

        {/* Header */}
        <div className={`p-6 sm:p-8 rounded-3xl border ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/80 backdrop-blur-xl' : 'border-ink/20 bg-cream'}`}>
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className={`w-8 h-8 ${theme === 'amicro' ? 'text-emerald-400' : 'text-moss'}`} />
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${theme === 'amicro' ? 'text-white' : 'font-serif text-ink'}`}>
              Политика конфиденциальности
            </h1>
          </div>
          <p className={`text-sm ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            Настоящая Политика обработки персональных данных составлена в соответствии с требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки и меры по обеспечению безопасности персональных данных ИП Трифан Анна Георгиевна (Садовый центр «Gardenia»).
          </p>
          <div className="mt-4 pt-4 border-t border-slate-800/60 text-xs opacity-75">
            Дата последнего обновления: 28 августа 2026 года | Оператор: ИП Трифан Анна Георгиевна | г. Омск, Аллея Ветеранов, 5
          </div>
        </div>

        {/* Content Body */}
        <div className={`p-6 sm:p-10 rounded-3xl border space-y-8 leading-relaxed text-sm sm:text-base ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/60 backdrop-blur-xl text-slate-300' : 'border-ink/15 bg-cream/70 text-ink'}`}>
          
          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              1. Общие положения
            </h2>
            <p>
              1.1. Оператор персональных данных — <strong>Индивидуальный предприниматель Трифан Анна Георгиевна</strong> (Садовый центр «Gardenia», далее — Оператор).
            </p>
            <p>
              1.2. Оператор ставит своей важнейшей целью и условием осуществления своей деятельности соблюдение прав и свобод человека и гражданина при обработке его персональных данных, в том числе защиты прав на прикосновенность частной жизни, личную и семейную тайну.
            </p>
            <p>
              1.3. Настоящая Политика применяется ко всей информации, которую Оператор может получить о посетителях и покупателях веб-сайта <span className="font-semibold underline">gardenia.ru</span>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              2. Состав и категории обрабатываемых персональных данных
            </h2>
            <p>2.1. Оператор может обрабатывать следующие персональные данные Пользователя:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Фамилия, имя, отчество;</li>
              <li>Адрес электронной почты (e-mail);</li>
              <li>Номер контактного телефона;</li>
              <li>Данные о выбранных товарах и времени самовывоза;</li>
              <li>История заказов и приобретенных товаров в Садовом центре.</li>
            </ul>
            <p>
              2.2. Также на сайте происходит сбор и обработка обезличенных данных о посетителях (в т.ч. файлов «cookie») с помощью сервисов интернет-статистики (Яндекс Метрика и др.).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              3. Цели обработки персональных данных
            </h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Оформление бронирования и подготова к выдаче самовывозом заказов растений, семян и садового инвентаря;</li>
              <li>Идентификация Пользователя, зарегистрированного на сайте;</li>
              <li>Уведомление Пользователя о статусе заказа, акциях и специальных предложениях (при наличии согласия);</li>
              <li>Предоставление эффективной клиентской и технической поддержки при возникновении проблем;</li>
              <li>Исполнение требований законодательства Российской Федерации.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              4. Правовые основания обработки персональных данных
            </h2>
            <p>
              4.1. Оператор обрабатывает персональные данные Пользователя только в случае их заполнения и/или отправки Пользователем самостоятельно через специальные формы, расположенные на сайте.
            </p>
            <p>
              4.2. Обработка персональных данных осуществляется на основании Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных», Закона РФ от 07.02.1992 № 2300-1 «О защите прав потребителей» и договоров розничной купли-продажи.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              5. Порядок сбора, хранения и передачи персональных данных
            </h2>
            <p>
              5.1. Безопасность персональных данных обеспечена путем реализации правовых, организационных и технических мер, необходимых для выполнения в полном объеме требований действующего законодательства в области защиты персональных данных.
            </p>
            <p>
              5.2. Персональные данные Пользователя никогда, ни при каких условиях не будут переданы третьим лицам, за исключением случаев, связанных с исполнением действующего законодательства (например, курьерским службам для доставки заказа).
            </p>
            <p>
              5.3. Срок обработки персональных данных является бессрочным. Пользователь может в любой момент отозвать свое согласие на обработку персональных данных, направив Оператору уведомление посредством электронной почты на адрес <span className="font-semibold text-emerald-400">hello@gardenia.ru</span> с пометкой «Отзыв согласия на обработку персональных данных».
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              6. Заключительные положения
            </h2>
            <p>
              6.1. Пользователь может получить любые разъяснения по интересующим вопросам, касающимся обработки его персональных данных, обратившись к Оператору по электронной почте <span className="font-semibold text-emerald-400">hello@gardenia.ru</span> или по телефону <span className="font-semibold">+7 (913) 140-80-80</span>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
