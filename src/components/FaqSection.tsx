'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';

interface FaqSectionProps {
  dict: SiteDictionary;
}

export function FaqSection({ dict }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const f = dict.faqSection;

  return (
    <section id="faq" className="border-b border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
            {f.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {f.title}
          </h2>
        </div>

        <div className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-canvas">
          {f.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-ink transition-colors hover:text-accent sm:px-6 sm:py-5 sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-accent transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-ink-secondary sm:px-6">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
