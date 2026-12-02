import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mirsadikov Sherzod — ИИ-агенты, промпт-инжиниринг и автоматизация бизнеса',
  description:
    'Проектирование и внедрение ИИ-агентов, Telegram-ботов, сквозной автоматизации процессов и генеративного рекламного медиа. Кейсы, услуги и образовательные продукты.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
