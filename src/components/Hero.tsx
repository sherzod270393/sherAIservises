import { ArrowDownRight, ArrowRight } from 'lucide-react';

const FOCUS_AREAS = [
  'AI Agents',
  'Prompt Engineering',
  'Telegram Bots',
  'Business Automation',
  'Ad Media',
];

export function Hero() {
  return (
    <section className="border-b border-line bg-canvas py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>ИИ-системы, боты и автоматизация под ключ</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
            Проектирую ИИ-агентов, Telegram-ботов и автоматизацию, которая
            экономит ресурсы бизнеса
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            От строгой архитектуры промптов и интеграции с CRM до генеративного
            рекламного продакшена. Превращаю разрозненные нейросети в
            предсказуемые рабочие инструменты с измеримым результатом.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#cases"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-medium text-surface transition-all hover:bg-accent"
            >
              <span>Смотреть кейсы</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#lead-form"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-medium text-ink transition-all hover:border-ink/40 hover:bg-canvas"
            >
              <span>Оставить заявку</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-6">
            <span className="mr-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Стек и фокус:
            </span>
            {FOCUS_AREAS.map((area) => (
              <span
                key={area}
                className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
