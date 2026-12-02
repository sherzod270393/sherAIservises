'use client';

import { useState } from 'react';
import type {
  CaseStudy,
  LeadFormat,
  ProductOffering,
  ServiceItem,
} from '@/types';
import { Header } from './Header';
import { Hero } from './Hero';
import { ServiceDemosSection } from './ServiceDemosSection';
import { CasesSection } from './CasesSection';
import { OfferingsSection } from './OfferingsSection';
import { AboutMethodology } from './AboutMethodology';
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
  const [preselectedOffering, setPreselectedOffering] = useState<{
    format: LeadFormat;
    id: string;
    title: string;
  } | null>(null);

  const handleSelectOffering = (offering: {
    format: 'service' | 'product';
    id: string;
    title: string;
  }) => {
    setPreselectedOffering({
      format: offering.format,
      id: offering.id,
      title: offering.title,
    });
    const el = document.getElementById('lead-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServiceDemosSection
          services={services}
          onSelectOffering={handleSelectOffering}
        />
        <CasesSection initialCases={initialCases} />
        <OfferingsSection
          services={services}
          products={products}
          onSelectOffering={handleSelectOffering}
        />
        <AboutMethodology />
        <LeadForm
          services={services}
          products={products}
          preselected={preselectedOffering}
        />
      </main>
      <Footer />
      <AiAssistantWidget onSelectOffering={handleSelectOffering} />
    </div>
  );
}
