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
    <header className="sticky top-0 z-40 border-b border-sky-200/80 bg-white/85 shadow-[0_4px_24px_-8px_rgba(2,132,199,0.12)] backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-8">
        {/* Логотип в левом верхнем углу */}
        <Link
          href="/"
          className="group flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          aria-label="Mirsadikov Sherzod Ai — На главную"
        >
          <span className="relative flex h-[58px] w-[148px] items-center justify-center overflow-hidden rounded-xl bg-black shadow-md ring-2 ring-sky-400/30 transition-all duration-200 group-hover:scale-[1.02] group-hover:ring-sky-400/70 sm:h-[76px] sm:w-[196px]">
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

        {/* Десктопная навигация — жирный выразительный шрифт */}
        <nav className="hidden items-center gap-1.5 md:flex lg:gap-2" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-bold tracking-tight text-ink transition-all hover:bg-sky-50 hover:text-accent lg:text-[15px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Действие и мобильный переключатель */}
        <div className="flex items-center gap-3">
          <a
            href="#lead-form"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sky transition-all hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-600 sm:inline-flex"
          >
            <span>Обсудить задачу</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50/70 text-ink transition-colors hover:bg-sky-100 md:hidden"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {mobileOpen && (
        <div className="border-t border-sky-200/80 bg-white/95 px-4 py-4 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-base font-bold text-ink transition-colors hover:bg-sky-50 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#lead-form"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-sky"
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
