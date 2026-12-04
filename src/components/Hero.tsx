'use client';

import Image from 'next/image';
import { Send, ArrowDownRight } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n';

interface HeroProps {
  dict: SiteDictionary;
}

export function Hero({ dict }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-accent shadow-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
              {dict.hero.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://t.me/Shavkatovich_Entrepreneur"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-sky transition-colors hover:bg-accent-hover"
              >
                <Send className="h-4 w-4" />
                <span>{dict.hero.primaryCta}</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>{dict.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Фото автора + плашка личного бренда */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl border border-line bg-surface p-3 shadow-sky-lg">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#070B12]">
                <Image
                  src="/images/hero-portrait.jpg"
                  alt={dict.hero.portraitCaption}
                  width={1024}
                  height={1024}
                  priority
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <div className="font-mono text-xs font-bold text-sky-300">
                    {dict.hero.portraitCaption}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-canvas p-2.5">
                <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-[#070B12]">
                  <Image
                    src="/images/brand-banner.jpg"
                    alt="MS Personal Brand"
                    width={1024}
                    height={576}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-xs font-semibold leading-snug text-ink-secondary">
                  {dict.hero.brandCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
