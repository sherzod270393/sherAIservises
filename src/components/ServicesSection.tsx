'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Clock, Maximize2, X } from 'lucide-react';
import type { ServiceItem } from '@/types';
import type { SiteDictionary } from '@/lib/i18n';

interface ServicesSectionProps {
  services: ServiceItem[];
  dict: SiteDictionary;
  onSelectService: (service: { id: string; title: string }) => void;
}

function LazyDemoVideo({
  src,
  poster,
  title,
  onExpand,
}: {
  src?: string;
  poster?: string;
  title: string;
  onExpand: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !src) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          void el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-[#071326]">
      {src ? (
        <video
          ref={videoRef}
          src={inView ? src : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={title}
          className="h-full w-full object-cover"
        />
      ) : null}

      <button
        type="button"
        onClick={onExpand}
        aria-label={title}
        className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-accent"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function ServicesSection({
  services,
  dict,
  onSelectService,
}: ServicesSectionProps) {
  const [expanded, setExpanded] = useState<{
    title: string;
    videoSrc: string;
    posterSrc?: string;
  } | null>(null);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const sDict = dict.servicesSection;

  return (
    <section id="services" className="border-b border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
            {sDict.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {sDict.title}
          </h2>
          <p className="mt-2 text-sm text-ink-secondary sm:text-base">
            {sDict.subtitle}
          </p>
        </div>

        {/* Единая сетка карточек одинаковой структуры */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const loc = sDict.items[service.id];
            const title = loc?.title ?? service.title;
            const benefit = loc?.benefit ?? service.benefit ?? service.description;
            const deliverables = loc?.deliverables ?? service.deliverables;
            const priceFrom = loc?.priceFrom ?? service.priceFrom;
            const timeline = loc?.timeline ?? service.timeline;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-colors hover:border-accent/60"
              >
                <div>
                  <LazyDemoVideo
                    src={service.videoSrc}
                    poster={service.posterSrc}
                    title={title}
                    onExpand={() => {
                      if (service.videoSrc) {
                        setExpanded({
                          title,
                          videoSrc: service.videoSrc,
                          posterSrc: service.posterSrc,
                        });
                      }
                    }}
                  />

                  <div className="p-6">
                    <h3 className="text-lg font-extrabold leading-snug text-ink">
                      {title}
                    </h3>

                    <div className="mt-3 rounded-xl border border-line bg-canvas p-3">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                        {sDict.benefitLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                        {benefit}
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                        {sDict.includedLabel}
                      </p>
                      <ul className="mt-2 space-y-2">
                        {deliverables.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-t border-line bg-canvas/60 p-5">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-ink-muted">
                        {sDict.priceLabel}
                      </span>
                      <span className="font-bold text-ink">{priceFrom}</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-[10px] uppercase text-ink-muted">
                        {sDict.timelineLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-ink-secondary">
                        <Clock className="h-3 w-3 text-accent" />
                        <span>{timeline}</span>
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService({ id: service.id, title })}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>{sDict.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={expanded.title}
          onClick={() => setExpanded(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <h3 className="text-base font-bold text-ink">{expanded.title}</h3>
              <button
                type="button"
                onClick={() => setExpanded(null)}
                aria-label="Закрыть видео"
                className="rounded-lg p-1.5 text-ink-muted hover:bg-canvas hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#071326]">
              <video
                src={expanded.videoSrc}
                poster={expanded.posterSrc}
                autoPlay
                muted
                loop
                controls
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
