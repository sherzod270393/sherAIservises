'use client';

import { ArrowRight } from 'lucide-react';
import type { ProductOffering } from '@/types';
import type { SiteDictionary } from '@/lib/i18n';

interface ProductsSectionProps {
  products: ProductOffering[];
  dict: SiteDictionary;
  onSelectProduct: (product: { id: string; title: string }) => void;
}

export function ProductsSection({
  products,
  dict,
  onSelectProduct,
}: ProductsSectionProps) {
  const pDict = dict.productsSection;

  return (
    <section id="products" className="border-b border-line bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
            {pDict.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {pDict.title}
          </h2>
          <p className="mt-2 text-sm text-ink-secondary sm:text-base">
            {pDict.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {products.map((product) => {
            const loc = pDict.items[product.id];
            const typeLabel = loc?.typeLabel ?? product.typeLabel;
            const statusLabel = loc?.statusLabel ?? product.statusLabel;
            const title = loc?.title ?? product.title;
            const description = loc?.description ?? product.description;
            const ctaLabel = loc?.ctaLabel ?? product.ctaLabel;

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm transition-colors hover:border-accent/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      {typeLabel}
                    </span>
                    <span className="rounded-full border border-accent/25 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent">
                      {statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-ink sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct({ id: product.id, title })}
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
