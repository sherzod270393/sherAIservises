'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import type { LeadFormat, ProductOffering, ServiceItem } from '@/types';

interface LeadFormProps {
  services: ServiceItem[];
  products: ProductOffering[];
  preselected?: {
    format: LeadFormat;
    id: string;
    title: string;
  } | null;
}

const FORMAT_OPTIONS: { value: LeadFormat; label: string }[] = [
  { value: 'service', label: 'Услуга' },
  { value: 'product', label: 'Курс или продукт' },
  { value: 'partnership', label: 'Сотрудничество' },
];

export function LeadForm({ services, products, preselected }: LeadFormProps) {
  const [format, setFormat] = useState<LeadFormat>('service');
  const [targetOfferingId, setTargetOfferingId] = useState<string>('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  useEffect(() => {
    if (!preselected) return;
    setFormat(preselected.format);
    setTargetOfferingId(preselected.id);
    setSubmittedLeadId(null);
    setErrorMsg(null);
    setFieldErrors({});
  }, [preselected]);

  const availableTargets =
    format === 'service'
      ? services.map((s) => ({ id: s.id, title: s.title }))
      : format === 'product'
        ? products.map((p) => ({ id: p.id, title: p.title }))
        : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setFieldErrors({});

    const selectedTarget = availableTargets.find(
      (t) => t.id === targetOfferingId
    );

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format,
          targetOfferingId: selectedTarget?.id || undefined,
          targetOfferingTitle: selectedTarget?.title || undefined,
          name,
          contact,
          company,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Не удалось отправить заявку');
        if (data.details) {
          setFieldErrors(data.details);
        }
        return;
      }

      setSubmittedLeadId(data.lead?.id || 'ok');
      setName('');
      setContact('');
      setCompany('');
      setMessage('');
      setTargetOfferingId('');
    } catch {
      setErrorMsg('Ошибка сети. Попробуйте отправить заявку ещё раз.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lead-form" className="bg-gradient-to-b from-[#F0F7FF] to-sky-100/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-sky-200/90 bg-white/95 p-6 shadow-sky sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Заявка и предзапись
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Обсудить задачу или записаться на продукт
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Оставьте контакты и краткое описание задачи. Я изучу контекст и
              вернусь с конкретным предложением по архитектуре, срокам и
              стоимости.
            </p>

            <div className="mt-8 space-y-3 border-t border-sky-100 pt-6 text-sm text-ink-secondary">
              <div>
                <span className="font-mono text-xs font-bold text-sky-700">Форматы:</span>
                <p className="mt-0.5 font-medium text-ink">
                  Разработка под ключ • Предзапись на курсы и шаблоны •
                  Партнёрство
                </p>
              </div>
              <div>
                <span className="font-mono text-xs font-bold text-sky-700">
                  Прямая связь:
                </span>
                <p className="mt-0.5 font-mono text-xs font-semibold text-ink sm:text-sm">
                  +998994894049 · +998770013334 · Помощник: +998952251122
                </p>
              </div>
              <div>
                <span className="font-mono text-xs font-bold text-sky-700">
                  Офис:
                </span>
                <p className="mt-0.5 text-ink">
                  г. Ташкент, Шайхонтохурский район, ул. Bog&apos;ko&apos;cha 20
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedLeadId ? (
              <div className="flex h-full flex-col items-start justify-center rounded-xl border border-accent/20 bg-accent-soft/50 p-6 sm:p-8">
                <CheckCircle2 className="h-8 w-8 text-accent" />
                <h3 className="mt-4 text-xl font-semibold text-ink">
                  Заявка успешно отправлена
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Данные сохранены в системе (идентификатор:{' '}
                  <span className="font-mono text-ink">{submittedLeadId}</span>).
                  Свяжусь с вами по указанному контакту в ближайшее время.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedLeadId(null)}
                  className="mt-6 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink/40"
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Выбор формата */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Формат обращения
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {FORMAT_OPTIONS.map((opt) => {
                      const active = format === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setFormat(opt.value);
                            setTargetOfferingId('');
                          }}
                          className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${
                            active
                              ? 'border-sky-500 bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-sky'
                              : 'border-sky-200 bg-sky-50/50 text-ink hover:border-sky-400 hover:bg-sky-50 hover:text-accent'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Выбор конкретной услуги или продукта */}
                {availableTargets.length > 0 && (
                  <div>
                    <label
                      htmlFor="targetOffering"
                      className="block text-sm font-medium text-ink"
                    >
                      {format === 'service'
                        ? 'Интересующая услуга (опционально)'
                        : 'Выбранный курс или продукт'}
                    </label>
                    <select
                      id="targetOffering"
                      value={targetOfferingId}
                      onChange={(e) => setTargetOfferingId(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      <option value="">
                        {format === 'service'
                          ? 'Не выбрано / комплексная задача'
                          : 'Выберите продукт или курс'}
                      </option>
                      {availableTargets.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="leadName"
                      className="block text-sm font-medium text-ink"
                    >
                      Имя *
                    </label>
                    <input
                      id="leadName"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs text-red-600">
                        {fieldErrors.name[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="leadContact"
                      className="block text-sm font-medium text-ink"
                    >
                      Telegram / Email / Телефон *
                    </label>
                    <input
                      id="leadContact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="@username или email@domain.com"
                      className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                    {fieldErrors.contact && (
                      <p className="mt-1 text-xs text-red-600">
                        {fieldErrors.contact[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="leadCompany"
                    className="block text-sm font-medium text-ink"
                  >
                    Компания или проект (опционально)
                  </label>
                  <input
                    id="leadCompany"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Название проекта или ниша"
                    className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="leadMessage"
                    className="block text-sm font-medium text-ink"
                  >
                    Задача или комментарий *
                  </label>
                  <textarea
                    id="leadMessage"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Опишите текущую задачу, желаемый результат или вопрос по продукту..."
                    className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-red-600">
                      {fieldErrors.message[0]}
                    </p>
                  )}
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sky transition-all hover:from-sky-500 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Отправка...' : 'Отправить заявку'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
