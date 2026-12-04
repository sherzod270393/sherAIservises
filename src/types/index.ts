export type Locale = 'ru' | 'uz' | 'en';

export type CaseCategory =
  | 'ai-agents'
  | 'telegram-bots'
  | 'automation'
  | 'ad-media'
  | 'web-brand';

export type CaseTag =
  | 'AI Agents'
  | 'Telegram Bots'
  | 'Automation'
  | 'Ad Media'
  | 'Prompt Engineering'
  | 'Personal Brand'
  | 'Web & Apps';

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: CaseCategory;
  categoryLabel: string;
  tags: CaseTag[];
  task: string;
  solution: string;
  capabilities?: string[];
  promptApproach: string;
  tools: string[];
  result?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  published: boolean;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  benefit?: string;
  description: string;
  deliverables: string[];
  timeline: string;
  priceFrom: string;
  videoSrc?: string;
  posterSrc?: string;
}

export type OfferingStatus = 'available' | 'preorder' | 'coming_soon';

export interface ProductOffering {
  id: string;
  slug: string;
  type: 'course' | 'template' | 'guide';
  typeLabel: string;
  title: string;
  description: string;
  status: OfferingStatus;
  statusLabel: string;
  ctaLabel: string;
  features: string[];
  priceLabel: string;
  currency: string;
}

export type LeadFormat = 'service' | 'product' | 'partnership';
export type LeadStatus = 'new' | 'in_progress' | 'completed' | 'archived';

export interface LeadSubmission {
  id: string;
  format: LeadFormat;
  targetOfferingId?: string;
  targetOfferingTitle?: string;
  name: string;
  contact: string;
  company?: string;
  message: string;
  consent?: boolean;
  status: LeadStatus;
  createdAt: string;
}

export interface OrderIntent {
  id: string;
  userId: string;
  offeringId: string;
  amount: number;
  currency: 'USD' | 'RUB' | 'UZS';
  paymentProvider: 'stripe' | 'click' | 'payme' | 'telegram_stars';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  createdAt: string;
}

export interface UserAccess {
  id: string;
  userId: string;
  offeringId: string;
  orderId: string;
  accessGrantedAt: string;
  expiresAt: string | null;
}
