'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SketchCard } from '@/components/sketch/SketchCard';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const posts = [
  {
    slug: 'peresadka-fikusov-vesnoy',
    title: 'Как пересадить фикус весной: инструкция от садовника',
    excerpt: 'Весна — лучшее время для пересадки фикусов. Рассказываем, как не повредить корни, какой грунт выбрать и как часто поливать после процедуры.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&h=500&fit=crop',
    date: '15 мая 2025',
    readTime: '5 мин',
    category: 'Уход',
    tags: ['фикус', 'пересадка', 'весна'],
  },
  {
    slug: 'sukkulenty-dlya-nachinayushih',
    title: '5 суккулентов, которые не умрут у новичка',
    excerpt: 'Эхеверия, алоэ, хавортия, седум и литопс — самые неприхотливые зелёные питомцы. Советы по поливу, свету и выбору горшка.',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=800&h=500&fit=crop',
    date: '28 апреля 2025',
    readTime: '7 мин',
    category: 'Для начинающих',
    tags: ['суккуленты', 'уход', 'начало'],
  },
  {
    slug: 'rassada-tomatov-balcone',
    title: 'Помидоры на балконе: инструкция от семени до урожая',
    excerpt: 'Сорта, подходящие для контейнеров, правильный грунт, расписание подкормок и как защитить от фитофторы. Урожай на подоконнике — это реально.',
    image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=800&h=500&fit=crop',
    date: '10 апреля 2025',
    readTime: '9 мин',
    category: 'Огород',
    tags: ['рассада', 'помидоры', 'балкон'],
  },
  {
    slug: 'monstera-deliociosa-sekreti',
    title: 'Секреты монстеры: почему нет дырочек и что делать',
    excerpt: 'Если ваша монстера похожа на обычное филодендрон — возможно, ей не хватает света или поддержки. Разбираем типичные ошибки.',
    image: 'https://images.unsplash.com/photo-1617173944883-6a2741f7105c?w=800&h=500&fit=crop',
    date: '3 апреля 2025',
    readTime: '4 мин',
    category: 'Комнатные',
    tags: ['монстера', 'советы', 'свет'],
  },
  {
    slug: 'zemlyanika-na-gryadkah',
    title: 'Земляника: посадка, уход и 5 способов борьбы с улитками',
    excerpt: 'Самые сладкие ягоды вырастают из правильно посаженной рассады. Как подготовить грядку, поливать и защитить урожай.',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800&h=500&fit=crop',
    date: '25 марта 2025',
    readTime: '8 мин',
    category: 'Огород',
    tags: ['ягоды', 'земляника', 'вредители'],
  },
  {
    slug: 'lavanda-zima',
    title: 'Как подготовить лаванду к зиме: проверенные приёмы',
    excerpt: 'Мульчирование, укрытие, обрезка осенью — что работает в нашем климате, а что только навредит. Личный опыт садовника Gardenia.',
    image: 'https://images.unsplash.com/photo-1498579397066-22750a2609db?w=800&h=500&fit=crop',
    date: '12 марта 2025',
    readTime: '6 мин',
    category: 'Сад',
    tags: ['лаванда', 'зима', 'подготовка'],
  },
];

export default function BlogPage() {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-100 font-sans' : 'bg-paper text-ink font-serif'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className={`text-4xl lg:text-5xl font-bold mb-4 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
            Блог оранжереи Gardenia 🌿
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            Советы, истории и маленькие секреты — от агрономов оранжереи для ваших зелёных друзей
          </p>
        </div>

        {/* Featured post */}
        <div className="mb-12">
          {theme === 'amicro' ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl overflow-hidden group hover:border-emerald-500/40 transition-colors">
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-video md:aspect-auto bg-slate-950 overflow-hidden">
                  <Image
                    src={posts[0].image}
                    alt={posts[0].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    sizes="50vw"
                    priority
                  />
                </div>
                <div className="p-6 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 font-semibold text-xs border border-emerald-500/30 rounded-full">
                      {posts[0].category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" /> {posts[0].date}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" /> {posts[0].readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                    <Link href={`/blog/${posts[0].slug}`}>{posts[0].title}</Link>
                  </h2>
                  <p className="text-slate-300 leading-relaxed mb-6">{posts[0].excerpt}</p>
                  <Link href={`/blog/${posts[0].slug}`}>
                    <span className="inline-flex items-center gap-2 text-base font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
                      Читать полностью <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <SketchCard className="overflow-hidden group">
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-video md:aspect-auto bg-linen overflow-hidden">
                  <Image
                    src={posts[0].image}
                    alt={posts[0].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="50vw"
                    priority
                  />
                </div>
                <div className="p-6 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-moss/10 text-moss-dark font-sketch text-xs border border-moss/20 rounded-sketch-sm">
                      {posts[0].category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-ink-muted">
                      <Calendar className="w-3.5 h-3.5" /> {posts[0].date}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-ink-muted">
                      <Clock className="w-3.5 h-3.5" /> {posts[0].readTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl lg:text-3xl text-ink mb-4 group-hover:text-moss transition-colors">
                    <Link href={`/blog/${posts[0].slug}`}>{posts[0].title}</Link>
                  </h2>
                  <p className="text-ink-light leading-relaxed mb-6">{posts[0].excerpt}</p>
                  <Link href={`/blog/${posts[0].slug}`}>
                    <span className="inline-flex items-center gap-2 font-sketch text-lg text-moss hover:text-moss-dark transition-colors border-b-2 border-moss/30 hover:border-moss pb-1">
                      Читать полностью <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </SketchCard>
          )}
        </div>

        {/* Posts grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post) => (
            <React.Fragment key={post.slug}>
              {theme === 'amicro' ? (
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl overflow-hidden group h-full flex flex-col hover:border-emerald-500/40 transition-colors">
                  <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] bg-slate-950 overflow-hidden block">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      sizes="33vw"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3 text-xs text-slate-400">
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/30 rounded-full">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" /> {post.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-slate-800">
                      {post.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-1 text-xs text-slate-400">
                          <Tag className="w-3 h-3 text-emerald-400" /> {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <SketchCard className="overflow-hidden group h-full flex flex-col">
                  <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] bg-linen overflow-hidden block">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="33vw"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3 text-xs text-ink-muted">
                      <span className="px-2 py-0.5 bg-moss/10 text-moss-dark font-sketch border border-moss/20 rounded-sketch-sm">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {post.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl text-ink mb-2 group-hover:text-moss transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-ink-light text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-ink/10">
                      {post.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-1 text-xs text-ink-muted">
                          <Tag className="w-3 h-3 text-moss" /> {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SketchCard>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

