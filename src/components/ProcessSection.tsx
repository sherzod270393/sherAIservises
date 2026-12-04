'use client';

import type { SiteDictionary } from '@/lib/i18n';

interface ProcessSectionProps {
  dict: SiteDictionary;
}

export function ProcessSection({ dict }: ProcessSectionProps) {
  const p = dict.processSection;

  return (
    <section id="process" className="border-b border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
            {p.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {p.title}
          </h2>
          <p className="mt-2 text-sm text-ink-secondary sm:text-base">
            {p.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-line bg-surface p-6 shadow-sm transition-colors hover:border-accent/60"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft font-mono text-xs font-bold text-accent">
                {step.num}
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
