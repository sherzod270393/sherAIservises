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
    <section id="about" className="border-b border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Обо мне и методология
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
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

            <div className="mt-6 rounded-xl border border-line bg-canvas p-4">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Ключевой стандарт
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink">
                Каждый проект передаётся с документацией, прозрачной логикой
                промптов и понятными инструкциями для команды.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-line bg-canvas p-5 transition-colors hover:border-ink/25"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
