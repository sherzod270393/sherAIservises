import { ArrowDownRight, ArrowRight, Sparkles, Zap, Bot, ShieldCheck } from 'lucide-react';

const FOCUS_AREAS = [
  'AI Agents',
  'Prompt Engineering',
  'Telegram Bots',
  'Business Automation',
  'Ad Media',
];

const HERO_HIGHLIGHTS = [
  {
    icon: Zap,
    metric: '2–7 дней',
    label: 'Запуск рабочих систем под ключ',
  },
  {
    icon: Sparkles,
    metric: 'от $49',
    label: 'Акция 1 месяц вместо $499',
  },
  {
    icon: Bot,
    metric: '+35%',
    label: 'Средний рост конверсии лидов',
  },
  {
    icon: ShieldCheck,
    metric: '24/7',
    label: 'Стабильная работа и поддержка',
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-sky-200/80 bg-gradient-to-b from-sky-100/80 via-[#F0F7FF] to-white py-14 sm:py-20 lg:py-24">
      {/* Светло-синяя декоративная сетка и сияние */}
      <div className="bg-sky-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-white/90 px-4 py-1.5 font-mono text-xs font-semibold text-sky-800 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-sky-500" />
              <span>ИИ-системы, боты и автоматизация под ключ</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
              Проектирую{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                ИИ-агентов, Telegram-ботов
              </span>{' '}
              и автоматизацию, которая экономит ресурсы бизнеса
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              От строгой архитектуры промптов и интеграции с CRM до генеративного
              рекламного продакшена. Превращаю разрозненные нейросети в
              предсказуемые рабочие инструменты с измеримым результатом.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#cases"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sky transition-all hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-600"
              >
                <span>Смотреть кейсы</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#lead-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-300 bg-white/95 px-6 py-3.5 text-sm font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-50 hover:text-accent"
              >
                <span>Оставить заявку</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-sky-200/80 pt-6">
              <span className="mr-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-800">
                Стек и фокус:
              </span>
              {FOCUS_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-sky-200 bg-white/90 px-3 py-1 font-mono text-xs font-semibold text-sky-900 shadow-sm"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Правая светло-синяя витрина показателей */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-sky-200/90 bg-white/85 p-5 shadow-sky-lg backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-sky-100 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-600">
                    Mirsadikov Sherzod Studio
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-ink">
                    Инженерия под результат
                  </p>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700">
                  ● Акция 1 мес.
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {HERO_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/90 to-white p-4 transition-all hover:border-sky-300 hover:shadow-sm"
                    >
                      <Icon className="h-4 w-4 text-sky-600" />
                      <div className="mt-2 font-mono text-xl font-extrabold text-ink sm:text-2xl">
                        {item.metric}
                      </div>
                      <p className="mt-1 text-xs font-medium leading-snug text-ink-secondary">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/80 px-4 py-3 text-xs">
                <span className="font-semibold text-ink">
                  Нужен такой же сайт или ИИ-система?
                </span>
                <a
                  href="#services"
                  className="shrink-0 font-bold text-sky-700 hover:text-sky-900"
                >
                  Услуги →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
