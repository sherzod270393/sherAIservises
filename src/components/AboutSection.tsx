'use client';

import Image from 'next/image';
import { Compass, Flag } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';

interface AboutSectionProps {
  dict: SiteDictionary;
}

export function AboutSection({ dict }: AboutSectionProps) {
  const a = dict.aboutSection;

  return (
    <section id="about" className="border-b border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* История и логотип бренда */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              {a.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {a.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {a.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-[#070B12] shadow-sky">
              <Image
                src="/images/brand-banner.jpg"
                alt="Mirsadikov Sherzod — Personal Brand"
                width={1024}
                height={576}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Мечта / Цель и Дорожная карта 6-12-18 мес */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-accent/35 bg-surface-soft/70 p-6 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                <Flag className="h-4 w-4" />
                <span>{a.goalLabel}</span>
              </div>
              <h3 className="mt-2 text-lg font-extrabold leading-snug text-ink sm:text-xl">
                {a.goalTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {a.goalText}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                <Compass className="h-4 w-4 text-accent" />
                <span>{a.roadmapTitle}</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {a.roadmap.map((item) => (
                  <div
                    key={item.period}
                    className="rounded-2xl border border-line bg-canvas p-5 transition-colors hover:border-accent/60"
                  >
                    <span className="inline-block rounded-md bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-bold text-accent">
                      {item.period}
                    </span>
                    <h4 className="mt-2.5 text-sm font-extrabold text-ink sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
