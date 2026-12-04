'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Sun, Moon } from 'lucide-react';
import type { Locale } from '@/types';
import type { SiteDictionary } from '@/lib/i18n';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  dict: SiteDictionary;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function Header({
  locale,
  onLocaleChange,
  theme,
  onToggleTheme,
  dict,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: dict.nav.services, href: '#services' },
    { label: dict.nav.works, href: '#works' },
    { label: dict.nav.about, href: '#about' },
    { label: dict.nav.contacts, href: '#contacts' },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-lg transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Логотип личного бренда в шапке */}
        <Link
          href="/"
          className="group flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Mirsadikov Sherzod — На главную"
        >
          <span className="relative flex h-11 w-[84px] items-center justify-center overflow-hidden rounded-xl border border-line bg-[#070B12] shadow-sm transition-transform duration-200 group-hover:scale-[1.02] sm:h-12 sm:w-[96px]">
            <Image
              src="/images/brand-banner.jpg"
              alt="Mirsadikov Sherzod"
              width={1024}
              height={576}
              priority
              className="h-full w-full object-cover"
            />
          </span>
        </Link>

        {/* Одинаковые 4 пункта навигации */}
        <nav
          className="hidden items-center gap-1 md:flex lg:gap-2"
          aria-label="Основная навигация"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-bold text-ink transition-colors hover:bg-accent-soft hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Переключатели языка, темы и бургер-меню */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-xl border border-line bg-canvas p-0.5"
            role="group"
            aria-label="Язык сайта"
          >
            {LOCALES.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLocaleChange(item.code)}
                  aria-pressed={active}
                  className={`rounded-lg px-2 py-1 font-mono text-xs font-bold transition-colors sm:px-2.5 ${
                    active
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? dict.theme.toLight : dict.theme.toDark}
            title={theme === 'dark' ? dict.theme.toLight : dict.theme.toDark}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-accent md:hidden"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-line bg-surface px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-1.5" aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-soft hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
