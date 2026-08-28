import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'О нас — Gardenia',
  description: 'История садового центра Gardenia. Уютный оазис растений с 2018 года: оранжерея, ландшафтный дизайн, флористика и чашка чая для каждого гостя.',
  keywords: ['садовый центр', 'о Gardenia', 'ландшафтный дизайн', 'флористика', 'омск'],
};

export default function AboutPage() {
  // ... всё содержимое остаётся без изменений
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl lg:text-6xl text-ink mb-6">Gardenia — <span className="text-moss italic">не просто магазин</span></h1>
        <p className="text-ink-light text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
          Мы — уютный садовый центр, где растения находят любящих хозяев, а хозяева — верных зелёных друзей.
          С 2018 года помогаем москвичам превращать балконы, подоконники и участки в маленькие оазисы.
        </p>
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {[
          { icon: 'Heart', title: 'С любовью к каждому листочку', description: 'Мы не торгуем «живым товаром» — мы находим хозяев для растений. Каждый экземпляр проверяем лично.' },
          { icon: 'Sprout', title: 'Советы, а не продажи', description: 'Если растение не подойдёт вашим условиям — мы скажем честно. Лучше уйти без покупки, чем с погибшим фикусом.' },
          { icon: 'Users', title: 'Соседи, а не продавцы', description: 'Приходите за семенами — уходите с чашкой чая и советом по борьбе с тлёй. Так у нас принято.' },
          { icon: 'Award', title: 'Качество без компромиссов', description: 'Саженцы от проверенных питомников. Горшки ручной работы от местных мастеров. Инструменты — те, которыми пользуемся сами.' },
        ].map((value, idx) => (
          <div key={value.title} className="bg-cream border-[1.5px] border-ink/10 rounded-sketch p-6 h-full flex flex-col items-center text-center hover:border-moss/30 transition-colors">
            <div className="w-14 h-14 bg-moss/10 rounded-sketch-sm flex items-center justify-center mb-4 text-moss">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {value.icon === 'Heart' && <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />}
                {value.icon === 'Sprout' && <><path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" /><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 .5-4.9 2z" /></>}
                {value.icon === 'Users' && <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>}
                {value.icon === 'Award' && <><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></>}
              </svg>
            </div>
            <h3 className="font-sketch text-xl text-ink mb-2">{value.title}</h3>
            <p className="text-ink-light text-sm leading-relaxed">{value.description}</p>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative aspect-[4/3] bg-linen rounded-sketch-lg border-[1.5px] border-ink/15 overflow-hidden shadow-sketch-lg">
          <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop" alt="Наш сад" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="space-y-6">
          <h2 className="font-serif text-3xl text-ink">История из дачного блокнота</h2>
          <p className="text-ink-light leading-relaxed">
            Gardenia началась с маленького уголка на Садовой улице. Марина, бывший биолог, привозила на продажу
            лишние черенки из собственной оранжереи. Люди приходили не столько за растениями, сколько за разговорами —
            и уходили с друзьями.
          </p>
          <p className="text-ink-light leading-relaxed">
            Так появились лавочки под деревом, чайник, потом — ландшафтный отдел, потом — флористика.
            Сегодня Gardenia — это команда из 12 человек, 800 м² оранжереи, собственная рассада и тысячи счастливых растений
            в городских квартирах и загородных садах.
          </p>
          <p className="text-ink-light leading-relaxed">
            Но дух остался прежним. Мы до сих пор пьём чай с гостями и отвечаем на вопросы «а почему у меня сохнет»
            даже если вы ничего не купили.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch-lg p-8 lg:p-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div><p className="font-sketch text-4xl text-moss mb-2">7+</p><p className="text-ink-light text-sm">Лет с вами</p></div>
          <div><p className="font-sketch text-4xl text-moss mb-2">12K</p><p className="text-ink-light text-sm">Растений нашли дом</p></div>
          <div><p className="font-sketch text-4xl text-moss mb-2">800</p><p className="text-ink-light text-sm">м² оранжереи</p></div>
          <div><p className="font-sketch text-4xl text-moss mb-2">4.9</p><p className="text-ink-light text-sm">Средняя оценка</p></div>
        </div>
      </div>
    </div>
  );
}
