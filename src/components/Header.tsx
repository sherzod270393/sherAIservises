'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Видео', href: '#demos' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Услуги', href: '#services' },
  { label: 'Продукты и курсы', href: '#products' },
  { label: 'Обо мне', href: '#about' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-8">
        {/* Логотип в левом верхнем углу */}
        <Link
          href="/"
          className="group flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          aria-label="Mirsadikov Sherzod Ai — На главную"
        >
          <span className="relative flex h-[58px] w-[148px] items-center justify-center overflow-hidden rounded-xl bg-black shadow-sm ring-1 ring-black/15 transition-transform duration-200 group-hover:scale-[1.02] sm:h-[76px] sm:w-[196px]">
            <Image
              src="/images/logo.jpg"
              alt="Mirsadikov Sherzod Ai"
              width={1024}
              height={682}
              priority
              className="h-full w-full scale-110 object-contain"
            />
          </span>
        </Link>

        {/* Десктопная навигация */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Действие и мобильный переключатель */}
        <div className="flex items-center gap-3">
          <a
            href="#lead-form"
            className="hidden items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-surface transition-all hover:bg-accent sm:inline-flex"
          >
            <span>Обсудить задачу</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {mobileOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-canvas hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#lead-form"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent"
            >
              <span>Обсудить задачу</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
