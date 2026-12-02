'use client';

import { ArrowRight, Sparkles, Clock, Check, Tag } from 'lucide-react';
import type { ProductOffering, ServiceItem } from '@/types';

const PROMO_PERIOD_LABEL = 'Акция 1 месяц (до 2 января 2027)';

interface OfferingsSectionProps {
  services: ServiceItem[];
  products: ProductOffering[];
  onSelectOffering: (offering: {
    format: 'service' | 'product';
    id: string;
    title: string;
  }) => void;
}

const STATUS_BADGE_STYLE: Record<ProductOffering['status'], string> = {
  available: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  preorder: 'border-accent/25 bg-accent-soft text-accent',
  coming_soon: 'border-line bg-canvas text-ink-secondary',
};

export function OfferingsSection({
  services,
  products,
  onSelectOffering,
}: OfferingsSectionProps) {
  return (
    <>
      {/* Блок «Услуги под заказ» */}
      <section id="services" className="border-b border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Услуги
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Разработка и внедрение под ключ
              </h2>
              <p className="mt-2 text-sm text-ink-secondary sm:text-base">
                Беру на себя полный цикл: от проектирования логики и системных
                промптов до интеграции в вашу инфраструктуру.
              </p>
            </div>

            <div className="inline-flex items-start gap-2.5 rounded-xl border border-accent/25 bg-accent-soft px-4 py-3 text-xs sm:items-center">
              <Tag className="mt-0.5 h-4 w-4 shrink-0 text-accent sm:mt-0" />
              <div>
                <p className="font-mono font-semibold uppercase tracking-wide text-accent">
                  {PROMO_PERIOD_LABEL}
                </p>
                <p className="mt-0.5 text-ink-secondary">
                  Все услуги до $100 вместо стандартной стоимости{' '}
                  <span className="font-mono line-through">$499</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 divide-y divide-line rounded-xl border border-line bg-canvas">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="grid grid-cols-1 gap-6 p-6 transition-colors hover:bg-surface lg:grid-cols-12 lg:items-start lg:p-7"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 font-mono text-xs text-ink-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-semibold text-ink">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-accent">
                    {service.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Что входит
                  </p>
                  <ul className="mt-2 space-y-2">
                    {service.deliverables.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-ink-secondary"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-row items-center justify-between gap-4 border-t border-line pt-4 lg:col-span-3 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                  <div className="lg:text-right">
                    {service.promoLabel && (
                      <span className="mb-1 inline-block rounded-full border border-accent/25 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-accent">
                        {service.promoLabel}
                      </span>
                    )}
                    <div className="flex flex-wrap items-baseline gap-2 lg:justify-end">
                      {service.originalPrice && (
                        <span className="font-mono text-xs text-ink-muted line-through">
                          {service.originalPrice}
                        </span>
                      )}
                      <span className="font-mono text-base font-bold text-accent">
                        {service.priceFrom}
                      </span>
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                      <Clock className="h-3 w-3" />
                      <span>{service.timeline}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectOffering({
                        format: 'service',
                        id: service.id,
                        title: service.title,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-all hover:border-accent hover:text-accent"
                  >
                    <span>Заказать</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Витрина «Продукты и курсы» */}
      <section id="products" className="border-b border-line bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Продукты и курсы
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Образовательная и цифровая витрина
              </h2>
              <p className="mt-2 text-sm text-ink-secondary sm:text-base">
                Практические материалы, шаблоны ботов и программы обучения,
                построенные на реальных коммерческих проектах.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Доступна ранняя предзапись</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-all hover:border-ink/30"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-ink-muted">
                      {product.typeLabel}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_BADGE_STYLE[product.status]}`}
                    >
                      {product.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
                    {product.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {product.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-4">
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectOffering({
                        format: 'product',
                        id: product.id,
                        title: product.title,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent"
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
