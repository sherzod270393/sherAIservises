'use client';

import Image from 'next/image';
import type { SiteDictionary } from '@/lib/i18n';

interface FooterProps {
  dict: SiteDictionary;
}

export function Footer({ dict }: FooterProps) {
  const year = 2026;
  const navItems = [
    { label: dict.nav.services, href: '#services' },
    { label: dict.nav.works, href: '#works' },
    { label: dict.nav.about, href: '#about' },
    { label: dict.nav.contacts, href: '#contacts' },
  ];

  return (
    <footer className="border-t border-line bg-surface py-10 transition-colors">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="relative h-10 w-[72px] shrink-0 overflow-hidden rounded-lg border border-line bg-[#070B12]">
            <Image
              src="/images/brand-banner.jpg"
              alt="Mirsadikov Sherzod"
              width={1024}
              height={576}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="text-sm font-extrabold text-ink">
              {dict.footer.rights}
            </div>
            <p className="mt-0.5 text-xs text-ink-secondary">
              {dict.footer.tagline}
            </p>
          </div>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-ink"
          aria-label="Навигация в подвале"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="font-mono text-xs text-ink-muted">
          © {year} {dict.footer.rights}
        </div>
      </div>
    </footer>
  );
}
