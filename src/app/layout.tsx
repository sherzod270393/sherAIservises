import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import './globals.css';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://sheraiservises-production.up.railway.app';

export const metadata: Metadata = {
  title: 'Mirsadikov Sherzod — ИИ-боты и автоматизация для вашего бизнеса',
  description:
    'ИИ-боты, Telegram-боты, автоматизация процессов, генеративное медиа и создание личного бренда и сайтов. Понятные решения под ключ.',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Mirsadikov Sherzod',
    locale: 'ru_RU',
    title: 'Mirsadikov Sherzod — ИИ-боты и автоматизация для вашего бизнеса',
    description:
      'ИИ-ассистенты, Telegram-боты, автоматизация процессов, генеративное медиа, личный бренд и веб-разработка.',
    images: [
      {
        url: '/images/brand-banner.jpg',
        width: 1024,
        height: 576,
        alt: 'Mirsadikov Sherzod — Personal Brand',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mirsadikov Sherzod — ИИ-боты и автоматизация для вашего бизнеса',
    description:
      'ИИ-ассистенты, Telegram-боты, автоматизация процессов и создание цифровых продуктов.',
    images: ['/images/brand-banner.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ms_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
