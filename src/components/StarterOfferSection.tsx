'use client';

import { Check, ArrowRight, Sparkles } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';

interface StarterOfferSectionProps {
  dict: SiteDictionary;
  onOrderStarter: () => void;
}

export function StarterOfferSection({
  dict,
  onOrderStarter,
}: StarterOfferSectionProps) {
  const s = dict.starter;

  return (
    <section id="starter" className="border-b border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-accent/30 bg-surface-soft/60 p-6 shadow-sky sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-surface px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{s.eyebrow}</span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {s.title}
              </h2>

              <p className="mt-3 text-lg font-bold text-ink">
                {s.offerName}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {s.offerSummary}
              </p>

              <div className="mt-6">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {s.includedLabel}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {s.included.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {s.priceLabel}
                    </span>
                    <p className="mt-1 text-lg font-extrabold text-ink">
                      {s.priceValue}
                    </p>
                  </div>

                  <div className="border-t border-line pt-4">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {s.timelineLabel}
                    </span>
                    <p className="mt-1 text-base font-bold text-ink-secondary">
                      {s.timelineValue}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOrderStarter}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white shadow-sky transition-colors hover:bg-accent-hover"
                >
                  <span>{s.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
