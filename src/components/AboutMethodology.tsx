import { Phone, Mail, MapPin, Instagram, UserCheck } from 'lucide-react';

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Декомпозиция процесса',
    description:
      'Разбираю бизнес-логику на атомарные шаги: где действительно нужен ИИ, а где надёжнее и дешевле отработает жёсткий алгоритм и API.',
  },
  {
    step: '02',
    title: 'Архитектура промпта',
    description:
      'Пишу системные инструкции с чёткими ролями, ограничениями, форматом ответа (JSON/Markdown) и защитой от галлюцинаций на базе RAG.',
  },
  {
    step: '03',
    title: 'Оркестрация и интеграции',
    description:
      'Связываю модели с Telegram, CRM, базами знаний и платёжными шлюзами через TypeScript, Python или n8n/Make с обработкой ошибок.',
  },
  {
    step: '04',
    title: 'Контроль качества и метрики',
    description:
      'Тестирую решения на реальных сценариях и краевых кейсах, замеряю скорость ответа, конверсию и стоимость токенов перед запуском.',
  },
];

export function AboutMethodology() {
  return (
    <section id="about" className="border-b border-sky-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Обо мне и методология
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Mirsadikov Sherzod
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Специализируюсь на прикладном промпт-инжиниринге, создании
              ИИ-агентов, Telegram-ботов, сквозной бизнес-автоматизации и
              генеративном рекламном медиа.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Мой принцип работы — не «прикручивать нейросеть ради тренда», а
              проектировать предсказуемые системы, которые сокращают время на
              рутину, повышают конверсию и стабильно работают в продакшене.
            </p>

            <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                Ключевой стандарт
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">
                Каждый проект передаётся с документацией, прозрачной логикой
                промптов и понятными инструкциями для команды.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-[#F4F9FF] to-white p-5 transition-all hover:border-sky-400 hover:shadow-sky"
              >
                <span className="font-mono text-xs font-bold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Контактная информация и офис в Ташкенте */}
        <div className="mt-12 rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50/90 via-[#F0F7FF] to-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-sky-200/70 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                Прямые контакты и офис
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
                Свяжитесь напрямую со мной или моим помощником
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-ink-secondary">
              г. Ташкент · Онлайн по всему миру
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Номера для связи */}
            <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                <Phone className="h-4 w-4" />
                <span>Номера для связи</span>
              </div>
              <div className="mt-3 space-y-2">
                <div>
                  <span className="block text-[11px] font-medium text-ink-muted">
                    Основной номер
                  </span>
                  <a
                    href="tel:+998994894049"
                    className="font-mono text-sm font-bold text-ink transition-colors hover:text-accent"
                  >
                    +998994894049
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-ink-muted">
                    Дополнительный личный номер
                  </span>
                  <a
                    href="tel:+998770013334"
                    className="font-mono text-sm font-bold text-ink transition-colors hover:text-accent"
                  >
                    +998770013334
                  </a>
                </div>
              </div>
            </div>

            {/* Помощник и Instagram */}
            <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                <UserCheck className="h-4 w-4" />
                <span>Помощник и соцсети</span>
              </div>
              <div className="mt-3 space-y-2">
                <div>
                  <span className="block text-[11px] font-medium text-ink-muted">
                    Номер помощника
                  </span>
                  <a
                    href="tel:+998952251122"
                    className="font-mono text-sm font-bold text-ink transition-colors hover:text-accent"
                  >
                    +998952251122
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-ink-muted">
                    Instagram
                  </span>
                  <a
                    href="https://instagram.com/001_sher.aka_official"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-sky-700 transition-colors hover:text-sky-900"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>001_sher.aka_official</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Почта и адрес офиса */}
            <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                <Mail className="h-4 w-4" />
                <span>Почта и офис</span>
              </div>
              <div className="mt-3 space-y-2">
                <div>
                  <span className="block text-[11px] font-medium text-ink-muted">
                    Электронная почта
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <a
                      href="mailto:mirsadikov@mail.ru"
                      className="break-all font-mono text-xs font-bold text-ink transition-colors hover:text-accent sm:text-sm"
                    >
                      mirsadikov@mail.ru
                    </a>
                    <a
                      href="mailto:sher27031993god@gmail.com"
                      className="break-all font-mono text-xs font-bold text-ink transition-colors hover:text-accent sm:text-sm"
                    >
                      sher27031993god@gmail.com
                    </a>
                  </div>
                </div>
                <div className="pt-1">
                  <span className="block text-[11px] font-medium text-ink-muted">
                    Адрес офиса
                  </span>
                  <p className="mt-0.5 flex items-start gap-1.5 text-xs font-semibold leading-snug text-ink sm:text-sm">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>
                      Город Ташкент, Шайхонтохурский район, улица Bog&apos;ko&apos;cha 20
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
