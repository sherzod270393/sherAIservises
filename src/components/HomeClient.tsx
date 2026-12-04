'use client';

import { useEffect, useState } from 'react';
import type {
  CaseStudy,
  LeadFormat,
  Locale,
  ProductOffering,
  ServiceItem,
} from '@/types';
import { DICTIONARIES } from '@/lib/i18n';
import { Header } from './Header';
import { Hero } from './Hero';
import { StarterOfferSection } from './StarterOfferSection';
import { ServicesSection } from './ServicesSection';
import { WorksSection } from './WorksSection';
import { ProcessSection } from './ProcessSection';
import { AboutSection } from './AboutSection';
import { ProductsSection } from './ProductsSection';
import { FaqSection } from './FaqSection';
import { LeadForm } from './LeadForm';
import { Footer } from './Footer';
import { AiAssistantWidget } from './AiAssistantWidget';

interface HomeClientProps {
  initialCases: CaseStudy[];
  services: ServiceItem[];
  products: ProductOffering[];
}

export function HomeClient({
  initialCases,
  services,
  products,
}: HomeClientProps) {
  const [locale, setLocale] = useState<Locale>('ru');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [preselectedOffering, setPreselectedOffering] = useState<{
    format: LeadFormat;
    id: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem('ms_locale');
      if (savedLocale === 'uz' || savedLocale === 'ru' || savedLocale === 'en') {
        setLocale(savedLocale);
        document.documentElement.lang = savedLocale;
      }
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('ms_locale', next);
    } catch {
      // ignore
    }
  };

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('ms_theme', next);
    } catch {
      // ignore
    }
  };

  const handleSelectOffering = (offering: {
    format: LeadFormat;
    id: string;
    title: string;
  }) => {
    setPreselectedOffering({
      format: offering.format,
      id: offering.id,
      title: offering.title,
    });
    const el = document.getElementById('contacts');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const dict = DICTIONARIES[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        locale={locale}
        onLocaleChange={handleLocaleChange}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        dict={dict}
      />

      <main className="flex-1">
        {/* 1. Hero */}
        <Hero dict={dict} />

        {/* 2. Стартовое предложение */}
        <StarterOfferSection
          dict={dict}
          onOrderStarter={() =>
            handleSelectOffering({
              format: 'service',
              id: 'starter-offer',
              title: dict.starter.offerName,
            })
          }
        />

        {/* 3. Услуги (6 карточек с видео и единой структурой) */}
        <ServicesSection
          services={services}
          dict={dict}
          onSelectService={(srv) =>
            handleSelectOffering({
              format: 'service',
              id: srv.id,
              title: srv.title,
            })
          }
        />

        {/* 4. Демо-проекты */}
        <WorksSection initialCases={initialCases} dict={dict} />

        {/* 5. Как работаем */}
        <ProcessSection dict={dict} />

        {/* 6. Обо мне и мой путь */}
        <AboutSection dict={dict} />

        {/* 7. Продукты «Скоро» */}
        <ProductsSection
          products={products}
          dict={dict}
          onSelectProduct={(prod) =>
            handleSelectOffering({
              format: 'product',
              id: prod.id,
              title: prod.title,
            })
          }
        />

        {/* 8. FAQ */}
        <FaqSection dict={dict} />

        {/* 9. Форма и контакты */}
        <LeadForm
          dict={dict}
          preselected={preselectedOffering}
          onClearPreselected={() => setPreselectedOffering(null)}
        />
      </main>

      <Footer dict={dict} />

      <AiAssistantWidget
        locale={locale}
        dict={dict}
        onSelectOffering={(item) => handleSelectOffering(item)}
      />
    </div>
  );
}
