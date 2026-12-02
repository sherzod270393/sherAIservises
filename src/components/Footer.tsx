import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-accent">
              MS
            </span>
            <span className="text-sm font-semibold text-ink">
              Mirsadikov Sherzod
            </span>
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            ИИ-агенты, промпт-инжиниринг, Telegram-боты и автоматизация.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-ink-secondary">
          <a href="#demos" className="hover:text-ink">
            Видео
          </a>
          <a href="#cases" className="hover:text-ink">
            Кейсы
          </a>
          <a href="#services" className="hover:text-ink">
            Услуги
          </a>
          <a href="#products" className="hover:text-ink">
            Продукты и курсы
          </a>
          <a href="#lead-form" className="hover:text-ink">
            Заявка
          </a>
          <Link href="/admin" className="font-mono text-ink-muted hover:text-ink">
            Admin
          </Link>
        </div>

        <div className="font-mono text-xs text-ink-muted">
          © {year} Mirsadikov Sherzod
        </div>
      </div>
    </footer>
  );
}
