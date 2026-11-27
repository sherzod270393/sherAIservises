'use client';

import { useState, useMemo } from 'react';
import { ArrowUpRight, X, CheckCircle2, Layers } from 'lucide-react';
import type { CaseStudy, CaseCategory } from '@/types';

interface CasesSectionProps {
  initialCases: CaseStudy[];
}

const FILTER_TABS: { id: 'all' | CaseCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'ai-agents', label: 'ИИ-агенты' },
  { id: 'telegram-bots', label: 'Telegram-боты' },
  { id: 'automation', label: 'Автоматизация' },
  { id: 'ad-media', label: 'Рекламное медиа' },
];

export function CasesSection({ initialCases }: CasesSectionProps) {
  const [cases, setCases] = useState<CaseStudy[]>(initialCases);
  const [activeFilter, setActiveFilter] = useState<'all' | CaseCategory>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const handleFilterChange = async (category: 'all' | CaseCategory) => {
    setActiveFilter(category);
    setIsLoading(true);
    try {
      const query = category === 'all' ? '' : `?category=${encodeURIComponent(category)}`;
      const res = await fetch(`/api/cases${query}`);
      if (res.ok) {
        const data = (await res.json()) as { cases: CaseStudy[] };
        setCases(data.cases);
      }
    } catch {
      // Fallback к клиентской фильтрации при сетевом сбое
      setCases(
        category === 'all'
          ? initialCases
          : initialCases.filter((item) => item.category === category)
      );
    } finally {
      setIsLoading(false);
    }
  };

  const visibleCases = useMemo(() => {
    if (activeFilter === 'all') return cases;
    return cases.filter((c) => c.category === activeFilter);
  }, [cases, activeFilter]);

  return (
    <section id="cases" className="border-b border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Портфолио
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Реализованные кейсы
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-secondary sm:text-base">
              Решения, собранные от архитектуры промпта и сценария до интеграции
              в рабочие процессы.
            </p>
          </div>

          {/* Фильтры по направлениям */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Фильтр кейсов по направлениям"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-line bg-surface text-ink-secondary hover:border-ink/30 hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Сетка кейсов */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 transition-opacity duration-200 ${
            isLoading ? 'opacity-60' : 'opacity-100'
          }`}
        >
          {visibleCases.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-all hover:border-ink/30 hover:shadow-sm sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
                    {item.categoryLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {item.title}
                </h3>

                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Задача
                    </dt>
                    <dd className="mt-0.5 text-ink-secondary">{item.task}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Решение
                    </dt>
                    <dd className="mt-0.5 text-ink-secondary">{item.solution}</dd>
                  </div>
                  <div className="rounded-lg border border-line bg-canvas p-3">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Результат
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">{item.result}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-xs text-ink-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(item)}
                  className="inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors group-hover:text-accent"
                >
                  <span>Детали кейса</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {visibleCases.length === 0 && (
          <div className="mt-10 rounded-xl border border-dashed border-line bg-surface p-10 text-center">
            <p className="text-sm text-ink-secondary">
              По выбранному фильтру кейсы пока не добавлены.
            </p>
          </div>
        )}
      </div>

      {/* Модальное окно детального просмотра кейса */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
                  {selectedCase.categoryLabel}
                </span>
                <h3
                  id="case-modal-title"
                  className="mt-3 text-xl font-semibold text-ink sm:text-2xl"
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="rounded-lg border border-line p-2 text-ink-secondary transition-colors hover:bg-canvas hover:text-ink"
                aria-label="Закрыть окно"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedCase.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {selectedCase.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-line bg-canvas p-3.5"
                  >
                    <div className="font-mono text-xl font-semibold text-accent">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-ink-secondary">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Задача
                </h4>
                <p className="mt-1 text-ink-secondary">{selectedCase.task}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Архитектура решения
                </h4>
                <p className="mt-1 text-ink-secondary">{selectedCase.solution}</p>
              </div>

              <div className="rounded-xl border border-line bg-canvas p-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink">
                  <Layers className="h-3.5 w-3.5 text-accent" />
                  <span>Подход к промпт-инжинирингу</span>
                </div>
                <p className="mt-2 text-ink-secondary">
                  {selectedCase.promptApproach}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Применённый стек
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedCase.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-accent/20 bg-accent-soft/60 p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    Итоговый результат
                  </span>
                  <p className="mt-0.5 font-medium text-ink">
                    {selectedCase.result}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-end gap-3 border-t border-line pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink-secondary hover:bg-canvas hover:text-ink"
              >
                Закрыть
              </button>
              <a
                href="#lead-form"
                onClick={() => setSelectedCase(null)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-surface hover:bg-accent"
              >
                <span>Обсудить похожий проект</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
