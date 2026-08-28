import { Metadata } from 'next';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import { Phone, MapPin, Check, Leaf, Flower, Scissors, TreePine, MessageCircle, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Услуги — Gardenia',
  description: 'Ландшафтный дизайн, подбор растений, флористика, онлайн-консультации и абонементное обслуживание растений.',
  keywords: ['ландшафтный дизайн', 'флористика', 'уход за растениями', 'консультация садовника'],
};

const services = [
  {
    icon: Leaf,
    title: 'Подбор растений',
    price: 'Бесплатно',
    description: 'Приходите с фото вашего пространства — мы подберём растения по освещению, влажности и вашему уровню опыта.',
    features: ['Анализ условий', 'Индивидуальный подбор', 'Составление списка ухода'],
    color: 'moss',
  },
  {
    icon: Scissors,
    title: 'Формовка и пересадка',
    price: 'от 500 ₽',
    description: 'Обрезка, прищипка, формирование кроны. Пересадка с сохранением корневого кома и правильным дренажом.',
    features: ['Работаем своими инструментами', 'Торф и горшки в наличии', 'Гарантия приживаемости'],
    color: 'terra',
  },
  {
    icon: TreePine,
    title: 'Ландшафтный дизайн',
    price: 'от 15 000 ₽',
    description: 'Проект озеленения участка до 10 соток. Схема посадок, подбор растений по зонам, визуализация.',
    features: ['Выезд на участок', 'План посадок', 'Список материалов'],
    color: 'moss',
  },
  {
    icon: Flower,
    title: 'Оформление мероприятий',
    price: 'от 3 000 ₽',
    description: 'Флористика и живые растения для свадеб, корпоративов, фотосессий. Композиции, арки, столы.',
    features: ['Живые цветы и растения', 'Монтаж в оранжерее или на объекте', 'Вывоз после мероприятия'],
    color: 'terra',
  },
  {
    icon: MessageCircle,
    title: 'Онлайн-консультация',
    price: '500 ₽ / 30 мин',
    description: 'Проблемы с растением? Пошлите фото — наш садовник диагностирует и даст рекомендации по лечению.',
    features: ['Ответ в течение 2 часов', 'Прописываем схему ухода', 'Поддержка после консультации'],
    color: 'moss',
  },
  {
    icon: Calendar,
    title: 'Оформление подписки',
    price: 'от 2 500 ₽ / мес',
    description: 'Раз в месяц готовим новое растение в кашпо для вашей коллекции в оранжерее. Идеально для офисов и кафе.',
    features: ['Меняем растения по сезону', 'Уход включён', 'Самовывоз из оранжереи'],
    color: 'terra',
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">Услуги Gardenia</h1>
        <p className="text-ink-light text-lg max-w-2xl mx-auto">
          Мы не просто продаём растения — мы помогаем им прижиться и преобразить ваше пространство
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {services.map((service) => {
          const Icon = service.icon;
          const isMoss = service.color === 'moss';
          return (
            <SketchCard key={service.title} className="p-6 h-full flex flex-col">
              <div className={`w-12 h-12 rounded-sketch-sm flex items-center justify-center mb-4 ${isMoss ? 'bg-moss/10 text-moss' : 'bg-terra/10 text-terra'}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-sketch text-2xl text-ink">{service.title}</h3>
                <span className={`font-sketch text-lg ${isMoss ? 'text-moss' : 'text-terra'}`}>{service.price}</span>
              </div>
              <p className="text-ink-light text-sm leading-relaxed mb-4 flex-1">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink-light">
                    <Check className={`w-4 h-4 shrink-0 ${isMoss ? 'text-moss' : 'text-terra'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <SketchButton variant={isMoss ? 'moss' : 'terra'} className="w-full justify-center">
                Заказать <ArrowRight className="w-4 h-4" />
              </SketchButton>
            </SketchCard>
          );
        })}
      </div>

      <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch-lg p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-left">
          <h2 className="font-serif text-3xl text-ink mb-3">Не нашли нужную услугу?</h2>
          <p className="text-ink-light max-w-lg">
            Позвоните или напишите — мы обсудим ваш запрос и подберём индивидуальное решение.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="tel:+79131408080"
            className="inline-flex items-center gap-2 px-6 py-3 bg-moss text-cream border-2 border-ink rounded-sketch font-sketch text-lg shadow-sketch hover:bg-moss-light transition-colors"
          >
            <Phone className="w-5 h-5" />
            +7‒913‒140‒80‒80
          </a>
          <Link href="/contacts">
            <SketchButton variant="ghost" className="justify-center">
              <MapPin className="w-5 h-5" />
              Приехать
            </SketchButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
