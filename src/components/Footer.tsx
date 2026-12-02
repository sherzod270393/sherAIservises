import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-200/80 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-accent">
              MS Ai
            </span>
            <span className="text-sm font-extrabold text-ink">
              Mirsadikov Sherzod
            </span>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            ИИ-агенты, промпт-инжиниринг, Telegram-боты и автоматизация.
          </p>
          <p className="mt-1 text-[11px] font-medium text-ink-muted">
            г. Ташкент, Шайхонтохурский р-н, ул. Bog&apos;ko&apos;cha 20 ·{' '}
            <a href="tel:+998994894049" className="font-mono hover:text-accent">
              +998994894049
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-bold text-ink">
          <a href="#demos" className="transition-colors hover:text-accent">
            Видео
          </a>
          <a href="#cases" className="transition-colors hover:text-accent">
            Кейсы
          </a>
          <a href="#services" className="transition-colors hover:text-accent">
            Услуги
          </a>
          <a href="#products" className="transition-colors hover:text-accent">
            Продукты и курсы
          </a>
          <a href="#about" className="transition-colors hover:text-accent">
            Контакты
          </a>
          <a href="#lead-form" className="transition-colors hover:text-accent">
            Заявка
          </a>
          <Link href="/admin" className="font-mono font-bold text-ink-muted transition-colors hover:text-accent">
            Admin
          </Link>
        </div>

        <div className="font-mono text-xs font-semibold text-ink-muted">
          © {year} Mirsadikov Sherzod
        </div>
      </div>
    </footer>
  );
}
