'use client';

import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    contact: '',
    subject: 'Вопрос о товаре',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Ошибка');

      setSubmitted(true);
    } catch {
      setError('Не удалось отправить. Попробуйте позже или позвоните нам.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 text-moss mx-auto mb-4" />
        <h3 className="font-sketch text-2xl text-ink mb-2">Сообщение отправлено!</h3>
        <p className="text-ink-light">Мы ответим вам в ближайшее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 bg-terra/10 border border-terra/30 rounded-sketch-sm text-terra-dark text-sm font-sketch">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-ink-light mb-1.5">Имя</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Анна"
            className="w-full px-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm text-ink-light mb-1.5">Телефон или email</label>
          <input
            type="text"
            required
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="anna@example.com"
            className="w-full px-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-ink-light mb-1.5">Тема</label>
        <select
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full px-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none transition-colors appearance-none"
        >
          <option>Вопрос о товаре</option>
          <option>Заказ услуги</option>
          <option>Отзыв</option>
          <option>Сотрудничество</option>
          <option>Другое</option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-ink-light mb-1.5">Сообщение</label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Расскажите, что вас интересует..."
          className="w-full px-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 font-sketch text-lg text-cream bg-moss border-2 border-ink rounded-sketch shadow-sketch hover:shadow-sketch-hover hover:bg-moss-light transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send className="w-5 h-5" />
        {loading ? 'Отправляем...' : 'Отправить сообщение'}
      </button>

      <p className="text-xs text-ink-muted text-center">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
      </p>
    </form>
  );
}
