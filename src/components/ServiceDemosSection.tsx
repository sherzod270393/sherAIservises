'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Maximize2, X, ArrowRight, Film } from 'lucide-react';
import type { ServiceItem } from '@/types';

interface ServiceDemoConfig {
  serviceId: string;
  tag: string;
  title: string;
  caption: string;
  duration: string;
  videoSrc: string;
}

const SERVICE_DEMOS: ServiceDemoConfig[] = [
  {
    serviceId: 'srv-ai-agents',
    tag: 'AI Agents · RAG',
    title: 'ИИ-агенты для квалификации лидов',
    caption: 'Мгновенная обработка диалогов за 30 секунд и передача тёплых заявок в CRM.',
    duration: '0:04',
    videoSrc: '/videos/ai-agents.mp4',
  },
  {
    serviceId: 'srv-telegram-bots',
    tag: 'Telegram Bots · Mini Apps',
    title: 'Умный Telegram-бот записи и оплат',
    caption: 'Выбор слота, приём оплаты и синхронизация календаря без участия менеджера.',
    duration: '0:04',
    videoSrc: '/videos/telegram-bots.mp4',
  },
  {
    serviceId: 'srv-automation',
    tag: 'Automation · n8n / API',
    title: 'Сквозная автоматизация процессов',
    caption: 'Единый конвейер таблиц, ИИ и CRM: скорость работы выше в 10 раз.',
    duration: '0:04',
    videoSrc: '/videos/automation.mp4',
  },
  {
    serviceId: 'srv-ad-media',
    tag: 'Ad Media · AI Studio',
    title: 'Генерация рекламного медиа-пака',
    caption: 'Визуалы, промо-ролики и звук в стиле бренда для снижения цены клика.',
    duration: '0:04',
    videoSrc: '/videos/ad-media.mp4',
  },
  {
    serviceId: 'srv-prompt-audit',
    tag: 'Prompt Audit · Quality',
    title: 'Аудит и оптимизация промптов',
    caption: 'Устранение галлюцинаций, строгий JSON-вывод и экономия до 40% токенов.',
    duration: '0:04',
    videoSrc: '/videos/prompt-audit.mp4',
  },
];

interface ServiceDemosSectionProps {
  services: ServiceItem[];
  onSelectOffering: (offering: {
    format: 'service' | 'product';
    id: string;
    title: string;
  }) => void;
}

function DemoVideoCard({
  demo,
  service,
  spanClass,
  onExpand,
  onSelect,
}: {
  demo: ServiceDemoConfig;
  service?: ServiceItem;
  spanClass: string;
  onExpand: () => void;
  onSelect: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-200/80 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-sky ${spanClass}`}
    >
      {/* Плеер промо-ролика */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#0B0E14]">
        <video
          ref={videoRef}
          src={demo.videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          aria-label={demo.title}
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>{demo.tag}</span>
          </span>
          <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-sm">
            {demo.duration}
          </span>
        </div>

        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? 'Воспроизвести ролик' : 'Пауза'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-accent"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={onExpand}
            aria-label={`Открыть ролик «${demo.title}» крупнее`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-accent"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Описание и акционная цена */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-base font-semibold leading-snug text-ink sm:text-lg">
            {demo.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            {demo.caption}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5">
          <div className="flex items-baseline gap-2">
            {service?.originalPrice && (
              <span className="font-mono text-xs text-ink-muted line-through">
                {service.originalPrice}
              </span>
            )}
            <span className="font-mono text-sm font-bold text-accent">
              {service?.priceFrom ?? 'до $100'}
            </span>
          </div>

          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 transition-colors hover:bg-sky-600 hover:text-white sm:text-sm"
          >
            <span>Заказать по акции</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServiceDemosSection({
  services,
  onSelectOffering,
}: ServiceDemosSectionProps) {
  const [expandedDemo, setExpandedDemo] = useState<ServiceDemoConfig | null>(null);

  useEffect(() => {
    if (!expandedDemo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedDemo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedDemo]);

  const serviceById = new Map(services.map((s) => [s.id, s]));

  return (
    <section id="demos" className="border-b border-sky-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent">
              <Film className="h-3.5 w-3.5" />
              <span>Видеодемонстрация услуг</span>
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Как работают решения на практике
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              Пять коротких роликов по 4 секунды — наглядная демонстрация
              каждого направления от ИИ-агентов до рекламного продакшена.
            </p>
          </div>
          <div className="font-mono text-xs text-ink-muted">
            5 роликов · 4 сек · автовоспроизведение
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICE_DEMOS.map((demo, idx) => {
            const srv = serviceById.get(demo.serviceId);
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <DemoVideoCard
                key={demo.serviceId}
                demo={demo}
                service={srv}
                spanClass={spanClass}
                onExpand={() => setExpandedDemo(demo)}
                onSelect={() => {
                  if (srv) {
                    onSelectOffering({
                      format: 'service',
                      id: srv.id,
                      title: srv.title,
                    });
                  }
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Модальное окно просмотра ролика */}
      {expandedDemo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={expandedDemo.title}
          onClick={() => setExpandedDemo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <div>
                <span className="font-mono text-xs text-accent">
                  {expandedDemo.tag}
                </span>
                <h3 className="text-base font-semibold text-ink sm:text-lg">
                  {expandedDemo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setExpandedDemo(null)}
                aria-label="Закрыть просмотр ролика"
                className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#0B0E14]">
              <video
                src={expandedDemo.videoSrc}
                autoPlay
                loop
                muted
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
