'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import type { CaseCategory, CaseStudy } from '@/types';
import type { SiteDictionary } from '@/lib/i18n';

interface WorksSectionProps {
  initialCases: CaseStudy[];
  dict: SiteDictionary;
}

export function WorksSection({ initialCases, dict }: WorksSectionProps) {
  const [cases, setCases] = useState<CaseStudy[]>(initialCases);
  const [activeFilter, setActiveFilter] = useState<'all' | CaseCategory>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const w = dict.worksSection;

  useEffect(() => {
    if (!selectedCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCase]);

  const handleFilterChange = async (category: 'all' | CaseCategory) => {
    setActiveFilter(category);
    setIsLoading(true);
    try {
      const query =
        category === 'all' ? '' : `?category=${encodeURIComponent(category)}`;
      const res = await fetch(`/api/cases${query}`);
      if (res.ok) {
        const data = (await res.json()) as { cases: CaseStudy[] };
        setCases(data.cases);
      }
    } catch {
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

  const getLocCase = (item: CaseStudy) => {
    const loc = w.items[item.id];
    return {
      title: loc?.title ?? item.title,
      categoryLabel: loc?.categoryLabel ?? item.categoryLabel,
      task: loc?.task ?? item.task,
      solution: loc?.solution ?? item.solution,
      capabilities: loc?.capabilities ?? item.capabilities ?? [],
      promptApproach: loc?.promptApproach ?? item.promptApproach,
    };
  };

  return (
    <section id="works" className="border-b border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              {w.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {w.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-secondary sm:text-base">
              {w.subtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={w.title}
          >
            {w.filters.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => void handleFilterChange(tab.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'border-accent bg-accent text-white shadow-sm'
                      : 'border-line bg-canvas text-ink hover:border-accent hover:text-accent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 transition-opacity duration-200 ${
            isLoading ? 'opacity-60' : 'opacity-100'
          }`}
        >
          {visibleCases.map((item) => {
            const loc = getLocCase(item);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6 shadow-sm transition-colors hover:border-accent/60"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-accent-soft px-3 py-1 font-mono text-xs font-bold text-accent">
                      {loc.categoryLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-ink sm:text-xl">
                    {loc.title}
                  </h3>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                        {w.taskLabel}
                      </dt>
                      <dd className="mt-0.5 text-ink-secondary">{loc.task}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                        {w.solutionLabel}
                      </dt>
                      <dd className="mt-0.5 text-ink-secondary">{loc.solution}</dd>
                    </div>
                    {loc.capabilities.length > 0 && (
                      <div className="rounded-xl border border-line bg-surface p-3.5">
                        <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                          {w.capabilitiesLabel}
                        </dt>
                        <dd className="mt-2 space-y-1.5">
                          {loc.capabilities.map((cap) => (
                            <div
                              key={cap}
                              className="flex items-start gap-2 text-xs font-medium text-ink sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="font-mono text-xs font-medium text-ink-muted"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:border-accent hover:text-accent sm:text-sm"
                  >
                    <span>{w.detailsBtn}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {visibleCases.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-line bg-canvas p-10 text-center">
            <p className="text-sm text-ink-secondary">{w.empty}</p>
          </div>
        )}
      </div>

      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const loc = getLocCase(selectedCase);
              return (
                <>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <span className="inline-block rounded-lg bg-accent-soft px-2.5 py-1 font-mono text-xs font-bold text-accent">
                        {loc.categoryLabel}
                      </span>
                      <h3
                        id="work-modal-title"
                        className="mt-3 text-xl font-extrabold text-ink sm:text-2xl"
                      >
                        {loc.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCase(null)}
                      aria-label={w.modalClose}
                      className="rounded-lg p-1.5 text-ink-muted hover:bg-canvas hover:text-ink"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="mt-6 space-y-5 text-sm leading-relaxed">
                    <div>
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                        {w.taskLabel}
                      </h4>
                      <p className="mt-1 text-ink-secondary">{loc.task}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                        {w.solutionLabel}
                      </h4>
                      <p className="mt-1 text-ink-secondary">{loc.solution}</p>
                    </div>
                    <div className="rounded-xl border border-line bg-canvas p-4">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                        <Layers className="h-3.5 w-3.5" />
                        <span>{w.modalPromptTitle}</span>
                      </div>
                      <p className="mt-1.5 text-ink">{loc.promptApproach}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                        {w.modalStackTitle}
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedCase.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-line bg-canvas px-3 py-1 font-mono text-xs font-semibold text-ink"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col justify-end gap-3 border-t border-line pt-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setSelectedCase(null)}
                      className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-accent"
                    >
                      {w.modalClose}
                    </button>
                    <a
                      href="#contacts"
                      onClick={() => setSelectedCase(null)}
                      className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover"
                    >
                      {w.modalDiscuss}
                    </a>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
}
