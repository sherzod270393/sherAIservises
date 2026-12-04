import type { CaseCategory, Locale } from '@/types';

export interface SiteDictionary {
  nav: {
    services: string;
    works: string;
    about: string;
    contacts: string;
  };
  theme: {
    toDark: string;
    toLight: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    portraitCaption: string;
    brandCaption: string;
  };
  starter: {
    eyebrow: string;
    title: string;
    offerName: string;
    offerSummary: string;
    includedLabel: string;
    included: string[];
    priceLabel: string;
    priceValue: string;
    timelineLabel: string;
    timelineValue: string;
    cta: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    benefitLabel: string;
    includedLabel: string;
    priceLabel: string;
    timelineLabel: string;
    cta: string;
    items: Record<
      string,
      {
        title: string;
        subtitle: string;
        benefit: string;
        deliverables: string[];
        priceFrom: string;
        timeline: string;
      }
    >;
  };
  worksSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: 'all' | CaseCategory; label: string }[];
    taskLabel: string;
    solutionLabel: string;
    capabilitiesLabel: string;
    detailsBtn: string;
    empty: string;
    modalPromptTitle: string;
    modalStackTitle: string;
    modalClose: string;
    modalDiscuss: string;
    items: Record<
      string,
      {
        title: string;
        categoryLabel: string;
        task: string;
        solution: string;
        capabilities: string[];
        promptApproach: string;
      }
    >;
  };
  processSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  aboutSection: {
    eyebrow: string;
    title: string;
    storyTitle: string;
    story: string[];
    goalLabel: string;
    goalTitle: string;
    goalText: string;
    roadmapTitle: string;
    roadmap: {
      period: string;
      title: string;
      desc: string;
    }[];
  };
  productsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Record<
      string,
      {
        typeLabel: string;
        statusLabel: string;
        title: string;
        description: string;
        ctaLabel: string;
      }
    >;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    phoneLabel: string;
    telegramLabel: string;
    emailLabel: string;
    form: {
      selectedPrefix: string;
      clearSelected: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      taskLabel: string;
      taskPlaceholder: string;
      consentText: string;
      submitBtn: string;
      submittingBtn: string;
      successTitle: string;
      successText: string;
      anotherBtn: string;
      consentError: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
  };
  assistant: {
    buttonLabel: string;
    headerTitle: string;
    headerSub: string;
    welcome: string;
    quickPrompts: string[];
    placeholder: string;
    typing: string;
    networkError: string;
  };
}

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  ru: {
    nav: {
      services: 'Услуги',
      works: 'Работы',
      about: 'Обо мне',
      contacts: 'Контакты',
    },
    theme: {
      toDark: 'Тёмная тема',
      toLight: 'Светлая тема',
    },
    hero: {
      badge: 'Mirsadikov Sherzod · ИИ и автоматизация',
      title: 'ИИ-боты и автоматизация для вашего бизнеса',
      subtitle:
        'Помогаю компаниям и предпринимателям автоматизировать общение с клиентами, заявки, рутину и цифровую упаковку без лишней сложности.',
      primaryCta: 'Написать в Telegram',
      secondaryCta: 'Посмотреть услуги',
      portraitCaption: 'Mirsadikov Sherzod · AI & Web',
      brandCaption: 'Личный бренд и технологичные продукты',
    },
    starter: {
      eyebrow: 'Стартовое предложение',
      title: 'Быстрый первый шаг для проверки идеи',
      offerName: 'Разбор процесса + рабочий прототип ИИ-бота или сценария',
      offerSummary:
        'Идеально, если вы хотите понять, как ИИ сработает именно в вашей задаче, перед запуском большого проекта.',
      includedLabel: 'Что входит',
      included: [
        'Созвон и разбор вашей текущей задачи или воронки заявок',
        'Простая схема автоматизации без сложных терминов',
        'Демо-прототип бота, ассистента или структуры сайта на тест',
      ],
      priceLabel: 'Цена',
      priceValue: 'По договорённости после короткого брифа',
      timelineLabel: 'Срок',
      timelineValue: 'Уточняется после обсуждения задачи',
      cta: 'Заказать стартовую услугу',
    },
    servicesSection: {
      eyebrow: 'Услуги',
      title: 'Понятные решения под ключ',
      subtitle:
        'Шесть направлений в едином формате: посмотрите короткое видео, пользу, состав работы и выберите нужную услугу.',
      benefitLabel: 'Польза',
      includedLabel: 'Что входит',
      priceLabel: 'Цена',
      timelineLabel: 'Срок',
      cta: 'Выбрать услугу',
      items: {
        'srv-ai-agents': {
          title: 'ИИ-боты и ассистенты для бизнеса',
          subtitle: 'Консультации, база знаний, сбор заявок',
          benefit:
            'Клиент получает понятный ответ по вашим услугам и условиям в любое время, а вы — готовый запрос без ручной рутины.',
          deliverables: [
            'Системная инструкция с защитой от выдумывания фактов',
            'Подключение ваших материалов (FAQ, услуги, правила)',
            'Отправка контактов и сути задачи в Telegram или CRM',
          ],
          priceFrom: 'По договорённости',
          timeline: 'После обсуждения',
        },
        'srv-telegram-bots': {
          title: 'Telegram-боты и Mini Apps',
          subtitle: 'Запись, каталог, формы и уведомления',
          benefit:
            'Клиент выбирает услугу, оставляет контакт и получает подтверждение прямо в привычном Telegram.',
          deliverables: [
            'Удобное меню с кнопками и проверка контактов',
            'Связка с Google Таблицами, календарём или CRM',
            'Инструкция по запуску и дальнейшей работе',
          ],
          priceFrom: 'По договорённости',
          timeline: 'После обсуждения',
        },
        'srv-automation': {
          title: 'Автоматизация рабочих процессов',
          subtitle: 'Связка сервисов через API, n8n и Make',
          benefit:
            'Убирает ручной перенос данных между сайтом, таблицами, мессенджерами и почтой.',
          deliverables: [
            'Разбор текущего процесса и простая схема связок',
            'Настройка сценария через API, n8n или Make',
            'Понятная инструкция и передача доступа',
          ],
          priceFrom: 'По договорённости',
          timeline: 'После обсуждения',
        },
        'srv-personal-brand-web': {
          title: 'Создание личного бренда, сайта и приложения',
          subtitle: 'Упаковка, дизайн, сайт и веб-приложение',
          benefit:
            'Цельный современный облик в сети: люди за несколько секунд понимают вашу ценность и оставляют заявку.',
          deliverables: [
            'Структура страницы, понятные тексты и визуальный стиль',
            'Адаптивный сайт или веб-приложение на Next.js',
            'Форма заявок, переключение языков и базовое SEO',
          ],
          priceFrom: 'По договорённости',
          timeline: 'После обсуждения',
        },
        'srv-ad-media': {
          title: 'Генеративное медиа для рекламы',
          subtitle: 'Визуалы, короткие ролики и аудио с помощью ИИ',
          benefit:
            'Помогает быстро подготовить аккуратные визуальные концепты и рекламные материалы в едином стиле.',
          deliverables: [
            'Серия ключевых изображений под вашу задачу',
            'Короткие промо-ролики и базовый звук',
            'Адаптация материалов под нужные форматы',
          ],
          priceFrom: 'По договорённости',
          timeline: 'После обсуждения',
        },
        'srv-prompt-audit': {
          title: 'Аудит и настройка промптов',
          subtitle: 'Улучшение существующих ИИ-сценариев',
          benefit:
            'Модель перестаёт сбиваться с инструкции, держит нужную структуру ответа и работает стабильнее.',
          deliverables: [
            'Разбор слабых мест в текущих промптах',
            'Обновлённые инструкции и формат результата',
            'Тестовые примеры для проверки качества',
          ],
          priceFrom: 'По договорённости',
          timeline: 'После обсуждения',
        },
      },
    },
    worksSection: {
      eyebrow: 'Работы',
      title: 'Демо-проекты и готовые сценарии',
      subtitle:
        'Примеры того, как устроены боты, автоматизации и веб-платформы — честно, без придуманных цифр и громких обещаний.',
      filters: [
        { id: 'all', label: 'Все' },
        { id: 'ai-agents', label: 'ИИ-агенты' },
        { id: 'telegram-bots', label: 'Telegram-боты' },
        { id: 'automation', label: 'Автоматизация' },
        { id: 'web-brand', label: 'Бренд и сайты' },
      ],
      taskLabel: 'Задача',
      solutionLabel: 'Решение',
      capabilitiesLabel: 'Что умеет',
      detailsBtn: 'Подробнее',
      empty: 'По выбранному фильтру пока нет демо-проектов.',
      modalPromptTitle: 'Логика и промпт-подход',
      modalStackTitle: 'Технологии',
      modalClose: 'Закрыть',
      modalDiscuss: 'Хочу похожее решение',
      items: {
        'demo-ai-lead-assistant': {
          title: 'ИИ-ассистент для консультации и приёма входящих заявок',
          categoryLabel: 'ИИ-агенты',
          task: 'Показать, как ИИ-консультант отвечает на частые вопросы клиента по базе знаний и собирает понятный запрос до разговора с человеком.',
          solution:
            'Собран прототип многоступенчатой инструкции с опорой только на проверенные материалы и аккуратной передачей данных.',
          capabilities: [
            'Отвечает на вопросы по услугам и условиям круглосуточно',
            'Уточняет суть задачи и удобный способ связи',
            'Передаёт структурированный запрос в Telegram или CRM',
          ],
          promptApproach:
            'Ролевая системная инструкция с защитой от выдумывания фактов и проверкой формата ответа.',
        },
        'demo-tg-booking-bot': {
          title: 'Telegram-бот для онлайн-записи и приёма заявок',
          categoryLabel: 'Telegram-боты',
          task: 'Показать удобную запись на консультацию прямо внутри Telegram без долгих переписок.',
          solution:
            'Реализован сценарий с кнопками выбора услуги, времени и мгновенным уведомлением владельцу.',
          capabilities: [
            'Пошаговый выбор услуги и удобного времени',
            'Проверка телефона или Telegram перед отправкой',
            'Уведомление о новой заявке в рабочий чат',
          ],
          promptApproach:
            'Пошаговая логика состояний для точной записи и ИИ-слой для свободных вопросов.',
        },
        'demo-content-automation': {
          title: 'Автоматизированный конвейер публикаций и задач',
          categoryLabel: 'Автоматизация',
          task: 'Убрать ручное копирование заметок и перенос заявок между таблицами и мессенджерами.',
          solution:
            'Настроена связка сценариев: исходный текст оформляется под формат площадки и сохраняется в рабочем списке.',
          capabilities: [
            'Принимает заметку или заявку из формы по webhook',
            'Адаптирует текст под нужный стиль и площадку',
            'Отправляет уведомление о готовности в Telegram',
          ],
          promptApproach:
            'Последовательная цепочка промптов: выделение главного → оформление → проверка на ясность.',
        },
        'demo-personal-brand-platform': {
          title: 'Платформа личного бренда со встроенным ИИ-помощником',
          categoryLabel: 'Бренд и сайты',
          task: 'Объединить портфолио, видео-демо услуг, ИИ-консультанта и приём заявок в одном быстром сайте.',
          solution:
            'Создан веб-продукт на Next.js и TypeScript со светлой и тёмной темой, 3 языками (UZ / RU / EN) и защищённой админкой.',
          capabilities: [
            'Переключение языков и темы оформления без перезагрузки',
            'ИИ-помощник, отвечающий строго по данным каталога',
            'Приём заявок в базу с защищённой админ-панелью',
          ],
          promptApproach:
            'Локальная логика + опциональная LLM со строгим запретом выдумывать цифры.',
        },
      },
    },
    processSection: {
      eyebrow: 'Как работаем',
      title: 'Четыре простых шага от идеи до запуска',
      subtitle: 'Прозрачный порядок работы без перегрузки и сложных терминов.',
      steps: [
        {
          num: '01',
          title: 'Заявка',
          desc: 'Вы оставляете имя, контакт и пару строк о задаче на сайте или пишете напрямую в Telegram.',
        },
        {
          num: '02',
          title: 'Обсуждение',
          desc: 'Разбираем цель, уточняем детали, согласовываем состав работ, стоимость и реальные сроки.',
        },
        {
          num: '03',
          title: 'Разработка',
          desc: 'Собираю ИИ-бота, автоматизацию, медиа или сайт и показываю рабочий результат на каждом этапе.',
        },
        {
          num: '04',
          title: 'Запуск и поддержка',
          desc: 'Передаю доступы, объясняю как пользоваться системой и остаюсь на связи после запуска.',
        },
      ],
    },
    aboutSection: {
      eyebrow: 'Обо мне и мой путь',
      title: 'Простой мальчик с большими амбициями',
      storyTitle: 'Моя история',
      story: [
        'Я обычный парень из Ташкента, который начал свой путь без громких связей — с искреннего любопытства к технологиям, желания учиться каждый день и создавать по-настоящему полезные вещи.',
        'Сегодня я глубоко погружаюсь в ИИ-инструменты, разработку ботов, автоматизацию и создание сильных цифровых продуктов. Для меня важна не красивая обёртка ради хайпа, а честный труд, ясность в общении и постоянный рост в каждом проекте.',
      ],
      goalLabel: 'Цель, к которой я иду',
      goalTitle:
        'Стать сильным IT-бизнесменом, инвестором, соло-предпринимателем в сфере ИИ и ментором для предпринимателей',
      goalText:
        'Я строю карьеру шаг за шагом: от практики и создания полезных ИИ-решений для бизнеса — к собственным технологическим продуктам, инвестициям в перспективные проекты и поддержке тех, кто начинает свой путь в предпринимательстве.',
      roadmapTitle: 'Дорожная карта развития',
      roadmap: [
        {
          period: 'Сейчас',
          title: 'Практика, проекты и прочная база',
          desc: 'Создаю ИИ-ботов, автоматизации, сайты и упаковку личных брендов. Нарабатываю сильное портфолио и доверие через качество работы.',
        },
        {
          period: 'Через 6 месяцев',
          title: 'Система, свои шаблоны и первые продукты',
          desc: 'Выпускаю готовые шаблоны ботов и практические материалы, выстраиваю стабильный поток проектов и укрепляю личный бренд.',
        },
        {
          period: 'Через 12 месяцев',
          title: 'Масштабирование и собственные ИИ-сервисы',
          desc: 'Запускаю самостоятельные цифровые продукты на базе ИИ и автоматизации, формирую команду под сложные задачи бизнеса.',
        },
        {
          period: 'Через 18 месяцев',
          title: 'IT-бизнес, инвестиции и менторство',
          desc: 'Развиваю устойчивый технологический бизнес, начинаю инвестировать в молодые IT-идеи и помогаю предпринимателям расти быстрее.',
        },
      ],
    },
    productsSection: {
      eyebrow: 'Продукты · Скоро',
      title: 'Готовятся к выходу',
      subtitle: 'Образовательные материалы и готовые шаблоны для самостоятельного старта.',
      items: {
        'prod-prompt-practicum': {
          typeLabel: 'Практикум',
          statusLabel: 'Скоро',
          title: 'Промпт-инжиниринг и сборка ИИ-агентов',
          description:
            'Пошаговый разбор логики системных промптов и подключения базы знаний без воды.',
          ctaLabel: 'Сообщить о выходе',
        },
        'prod-tg-lead-template': {
          typeLabel: 'Шаблон',
          statusLabel: 'Скоро',
          title: 'Шаблон Telegram-бота для приёма заявок',
          description:
            'Готовая архитектура бота с пошаговым опросом клиента, проверкой контактов и уведомлениями.',
          ctaLabel: 'Узнать о релизе',
        },
        'prod-ai-business-guide': {
          typeLabel: 'Гайд',
          statusLabel: 'Скоро',
          title: 'Как внедрить ИИ в процессы без кода',
          description:
            'Краткое руководство для предпринимателей: с каких простых задач начинать автоматизацию.',
          ctaLabel: 'Запросить доступ',
        },
      },
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Частые вопросы',
      items: [
        {
          q: 'Сколько стоит разработка?',
          a: 'Итоговая цена зависит от вашей задачи и объёма интеграций. Мы обсуждаем детали до старта, и я заранее называю точную стоимость без скрытых доплат.',
        },
        {
          q: 'Какие сроки выполнения?',
          a: 'Срок зависит от сложности: простой прототип или настройка промпта делается быстрее, полноценный сайт или сложная автоматизация требуют больше времени. Точный график фиксируем после обсуждения.',
        },
        {
          q: 'Как проходит оплата?',
          a: 'Условия и удобный формат оплаты обсуждаются индивидуально при старте — обычно с понятным разделением на этапы работы.',
        },
        {
          q: 'Что с поддержкой после запуска?',
          a: 'После запуска я передаю понятную инструкцию, помогаю разобраться с управлением и остаюсь на связи по техническим вопросам и доработкам.',
        },
        {
          q: 'Что нужно от клиента для старта?',
          a: 'Достаточно коротко описать вашу задачу своими словами, рассказать, какой результат вы хотите получить, и дать доступ к нужным сервисам, если требуется интеграция.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Контакты и заявка',
      title: 'Обсудим вашу задачу',
      subtitle:
        'Оставьте заявку через форму или напишите напрямую удобным способом.',
      directTitle: 'Прямые контакты',
      phoneLabel: 'Телефон',
      telegramLabel: 'Telegram',
      emailLabel: 'Электронная почта',
      form: {
        selectedPrefix: 'Выбрано:',
        clearSelected: 'Сбросить',
        nameLabel: 'Имя *',
        namePlaceholder: 'Как к вам обращаться',
        contactLabel: 'Контакт (Telegram, телефон или email) *',
        contactPlaceholder: '@username или +998...',
        taskLabel: 'Задача *',
        taskPlaceholder: 'Коротко опишите, что нужно сделать или автоматизировать...',
        consentText: 'Согласен на обработку персональных данных для ответа по заявке',
        submitBtn: 'Отправить заявку',
        submittingBtn: 'Отправка...',
        successTitle: 'Заявка отправлена',
        successText: 'Спасибо! Данные сохранены (номер обращения:',
        anotherBtn: 'Отправить ещё одну заявку',
        consentError: 'Отметьте согласие на обработку данных',
      },
    },
    footer: {
      tagline: 'ИИ-боты, автоматизация и создание цифровых продуктов.',
      rights: 'Mirsadikov Sherzod',
    },
    assistant: {
      buttonLabel: 'ИИ-помощник',
      headerTitle: 'ИИ-помощник',
      headerSub: 'Отвечаю на вопросы по услугам и сайту',
      welcome:
        'Здравствуйте! Я ИИ-помощник Mirsadikov Sherzod.\n\nПомогу сориентироваться в услугах, стартовом предложении, демо-проектах и контактах. О чём хотите спросить?',
      quickPrompts: [
        'С чего лучше начать?',
        'Какие есть услуги?',
        'Как связаться с Шерзодом?',
        'Покажи демо-проекты',
      ],
      placeholder: 'Задайте вопрос...',
      typing: 'Печатает ответ...',
      networkError:
        'Временная ошибка соединения. Попробуйте ещё раз или напишите в Telegram @Shavkatovich_Entrepreneur.',
    },
  },

  uz: {
    nav: {
      services: 'Xizmatlar',
      works: 'Loyihalar',
      about: 'Men haqimda',
      contacts: 'Aloqa',
    },
    theme: {
      toDark: "Qorong'i rejim",
      toLight: "Yorug' rejim",
    },
    hero: {
      badge: 'Mirsadikov Sherzod · AI va avtomatlashtirish',
      title: 'Biznesingiz uchun AI-botlar va avtomatlashtirish',
      subtitle:
        "Kompaniyalar va tadbirkorlarga mijozlar bilan muloqot, arizalar, kundalik jarayonlar va raqamli qadoqlashni ortiqcha murakkabliksiz yo'lga qo'yishda yordam beraman.",
      primaryCta: 'Telegramga yozish',
      secondaryCta: "Xizmatlarni ko'rish",
      portraitCaption: 'Mirsadikov Sherzod · AI & Web',
      brandCaption: 'Shaxsiy brend va texnologik mahsulotlar',
    },
    starter: {
      eyebrow: "Boshlang'ich taklif",
      title: "G'oyani tekshirish uchun tezkor birinchi qadam",
      offerName: "Jarayon tahlili + AI-bot yoki ssenariyning ishchi prototipi",
      offerSummary:
        "Katta loyihadan oldin AI aynan sizning vazifangizda qanday ishlashini amalda ko'rish uchun qulay format.",
      includedLabel: 'Nimalar kiradi',
      included: [
        "Joriy vazifangiz yoki arizalar oqimini birgalikda ko'rib chiqish",
        "Murakkab atamalarsiz oddiy avtomatlashtirish sxemasi",
        "Sinov uchun bot, yordamchi yoki sayt tuzilmasining prototipi",
      ],
      priceLabel: 'Narxi',
      priceValue: "Qisqa muhokamadan so'ng kelishiladi",
      timelineLabel: 'Muddati',
      timelineValue: "Vazifani muhokama qilgandan so'ng aniqlanadi",
      cta: "Boshlang'ich xizmatga ariza",
    },
    servicesSection: {
      eyebrow: 'Xizmatlar',
      title: 'Tayyor tushunarli yechimlar',
      subtitle:
        "Barcha 6 ta yo'nalish bir xil qulay tuzilmada: qisqa video, foyda, tarkib, narx, muddat va buyurtma tugmasi.",
      benefitLabel: 'Foydasi',
      includedLabel: 'Tarkibi',
      priceLabel: 'Narxi',
      timelineLabel: 'Muddati',
      cta: 'Xizmatni tanlash',
      items: {
        'srv-ai-agents': {
          title: 'Biznes uchun AI-botlar va yordamchilar',
          subtitle: "Maslahat berish, bilimlar bazasi, ariza yig'ish",
          benefit:
            "Mijoz xizmatlaringiz bo'yicha istalgan vaqtda aniq javob oladi, siz esa tayyor arizaga ega bo'lasiz.",
          deliverables: [
            "Faktlarni to'qib chiqarishdan himoyalangan tizimli yo'riqnoma",
            "Sizning ma'lumotlaringizni ulash (FAQ, xizmatlar, qoidalar)",
            "Kontakt va vazifani Telegram yoki CRM ga uzatish",
          ],
          priceFrom: 'Kelishiladi',
          timeline: 'Muhokamadan so‘ng',
        },
        'srv-telegram-bots': {
          title: 'Telegram-botlar va Mini Apps',
          subtitle: "Onlayn yozilish, katalog, formalar va bildirishnomalar",
          benefit:
            "Mijoz odatiy Telegram ichida xizmatni tanlab, bir necha bosishda ariza qoldiradi.",
          deliverables: [
            "Tugmali qulay menyu va kontaktlarni tekshirish",
            "Google Jadvallar, kalendar yoki CRM bilan ulash",
            "Ishga tushirish va foydalanish bo'yicha yo'riqnoma",
          ],
          priceFrom: 'Kelishiladi',
          timeline: 'Muhokamadan so‘ng',
        },
        'srv-automation': {
          title: 'Ish jarayonlarini avtomatlashtirish',
          subtitle: 'API, n8n va Make orqali servislarni bog‘lash',
          benefit:
            "Sayt, jadvallar, messenjerlar va pochta o'rtasida qo'lda ma'lumot ko'chirishni yo'q qiladi.",
          deliverables: [
            "Joriy jarayon tahlili va oddiy bog'lanish sxemasi",
            "API, n8n yoki Make orqali ssenariyni sozlash",
            "Tushunarli yo'riqnoma va ruxsatlarni topshirish",
          ],
          priceFrom: 'Kelishiladi',
          timeline: 'Muhokamadan so‘ng',
        },
        'srv-personal-brand-web': {
          title: 'Shaxsiy brend, sayt va ilova yaratish',
          subtitle: 'Qadoqlash, dizayn, sayt va veb-ilova',
          benefit:
            "Tarmoqda yaxlit zamonaviy ko'rinish: mehmonlar qiymatingizni tez tushunadi va ariza qoldiradi.",
          deliverables: [
            "Sahifa tuzilmasi, tushunarli matnlar va vizual uslub",
            "Next.js da moslashuvchan sayt yoki veb-ilova",
            "Ariza formasi, tillarni almashtirish va asosiy SEO",
          ],
          priceFrom: 'Kelishiladi',
          timeline: 'Muhokamadan so‘ng',
        },
        'srv-ad-media': {
          title: 'Reklama uchun generativ media',
          subtitle: 'AI yordamida vizual, qisqa video va audio',
          benefit:
            "Yagona uslubdagi chiroyli vizual konseptlar va reklama materiallarini tez tayyorlashga yordam beradi.",
          deliverables: [
            "Vazifangizga mos asosiy tasvirlar seriyasi",
            "Qisqa promo-roliklar va asosiy ovoz bezagi",
            "Kerakli reklama formatlariga moslashtirish",
          ],
          priceFrom: 'Kelishiladi',
          timeline: 'Muhokamadan so‘ng',
        },
        'srv-prompt-audit': {
          title: 'Promptlarni audit va sozlash',
          subtitle: 'Mavjud AI ssenariylarini yaxshilash',
          benefit:
            "Model ko'rsatmadan chalg'imaydi, javob tuzilmasini ushlab turadi va barqaror ishlaydi.",
          deliverables: [
            "Joriy promptlardagi zaif joylarni tahlil qilish",
            "Yangilangan tizimli ko'rsatmalar va natija formati",
            "Sifatni tekshirish uchun test misollari",
          ],
          priceFrom: 'Kelishiladi',
          timeline: 'Muhokamadan so‘ng',
        },
      },
    },
    worksSection: {
      eyebrow: 'Loyihalar',
      title: 'Demo-loyihalar va tayyor ssenariylar',
      subtitle:
        "Botlar, avtomatlashtirish va veb-platformalar qanday tuzilganiga halol misollar — to'qilgan raqamlarsiz.",
      filters: [
        { id: 'all', label: 'Barchasi' },
        { id: 'ai-agents', label: 'AI-agentlar' },
        { id: 'telegram-bots', label: 'Telegram-botlar' },
        { id: 'automation', label: 'Avtomatlashtirish' },
        { id: 'web-brand', label: 'Brend va saytlar' },
      ],
      taskLabel: 'Vazifa',
      solutionLabel: 'Yechim',
      capabilitiesLabel: 'Nimalarni biladi',
      detailsBtn: 'Batafsil',
      empty: "Tanlangan yo'nalish bo'yicha hozircha demo-loyiha yo'q.",
      modalPromptTitle: 'Mantiq va prompt yondashuvi',
      modalStackTitle: 'Texnologiyalar',
      modalClose: 'Yopish',
      modalDiscuss: "Shunga o'xshash yechim kerak",
      items: {
        'demo-ai-lead-assistant': {
          title: 'Arizalarni qabul qiluvchi AI-maslahatchi',
          categoryLabel: 'AI-agentlar',
          task: "AI-maslahatchi bilimlar bazasi asosida savollarga javob berib, menejerdan oldin aniq so'rov yig'ishini ko'rsatish.",
          solution:
            "Faqat tekshirilgan ma'lumotlarga tayangan ko'p bosqichli yo'riqnoma va ma'lumotlarni uzatish prototipi tuzildi.",
          capabilities: [
            'Xizmatlar va shartlar bo‘yicha 24/7 javob beradi',
            'Vazifa mohiyati va aloqa usulini aniqlashtiradi',
            'Tayyor arizani Telegram yoki CRM ga uzatadi',
          ],
          promptApproach:
            "Faktlarni to'qishdan himoyalangan rolli tizimli yo'riqnoma.",
        },
        'demo-tg-booking-bot': {
          title: 'Onlayn yozilish uchun Telegram-bot',
          categoryLabel: 'Telegram-botlar',
          task: "Uzoq yozishmalarsiz Telegram ichida maslahatga yozilish qulayligini ko'rsatish.",
          solution:
            "Xizmat va vaqtni tugmalar orqali tanlash hamda egasiga darhol xabar yuborish ssenariysi yaratildi.",
          capabilities: [
            "Xizmat va qulay vaqtni bosqichma-bosqich tanlash",
            'Yuborishdan oldin telefon yoki Telegramni tekshirish',
            'Ishchi chatga darhol bildirishnoma yuborish',
          ],
          promptApproach:
            "Aniq yozilish uchun qadamli holatlar mantiqi va savollar uchun AI qatlami.",
        },
        'demo-content-automation': {
          title: 'Kontent va vazifalar avtomatlashtirilgan konveyeri',
          categoryLabel: 'Avtomatlashtirish',
          task: "Qoralamalar va arizalarni jadvallar hamda messenjerlar o'rtasida qo'lda ko'chirishni olib tashlash.",
          solution:
            "Webhook orqali kirgan matn platforma formatiga moslanib, ish rejasida saqlanadigan ssenariy sozlandi.",
          capabilities: [
            'Forma yoki jadvaldan ma’lumotni avtomatik qabul qiladi',
            'Matnni kerakli uslub va tarmoqqa moslaydi',
            'Telegramga tayyorlik xabarini yuboradi',
          ],
          promptApproach: 'Ketma-ket promptlar zanjiri: asosiy fikr → formatlash → tahrir.',
        },
        'demo-personal-brand-platform': {
          title: 'AI-yordamchili shaxsiy brend platformasi',
          categoryLabel: 'Brend va saytlar',
          task: "Portfolio, xizmatlar videosi, AI-maslahatchi va ariza qabulini bitta tez saytda birlashtirish.",
          solution:
            "Next.js va TypeScript da yorug'/qorong'i rejimli, 3 tilli (UZ/RU/EN) va himoyalangan admin panelli veb-mahsulot yaratildi.",
          capabilities: [
            "Sahifani qayta yuklamasdan til va mavzuni almashtirish",
            "Katalog ma'lumotlari asosida javob beruvchi AI-yordamchi",
            "Token bilan himoyalangan ariza boshqaruv paneli",
          ],
          promptApproach: "Mahalliy mantiq + raqamlarni to'qish taqiqlangan LLM konteksti.",
        },
      },
    },
    processSection: {
      eyebrow: 'Ish tartibi',
      title: "G'oyadan ishga tushirishgacha 4 oddiy qadam",
      subtitle: 'Ortiqcha murakkabliksiz shaffof jarayon.',
      steps: [
        {
          num: '01',
          title: 'Ariza',
          desc: "Saytda ismingiz, aloqa ma'lumoti va vazifangizni qoldirasiz yoki Telegramga yozasiz.",
        },
        {
          num: '02',
          title: 'Muhokama',
          desc: "Maqsadni aniqlaymiz, ish hajmi, narx va aniq muddatlarni kelishib olamiz.",
        },
        {
          num: '03',
          title: 'Ishlab chiqish',
          desc: "AI-bot, avtomatlashtirish, media yoki saytni yarataman va natijani bosqichma-bosqich ko'rsataman.",
        },
        {
          num: '04',
          title: "Ishga tushirish va qo'llab-quvvatlash",
          desc: "Ruxsatlarni topshiraman, tizimdan foydalanishni tushuntiraman va aloqada qolaman.",
        },
      ],
    },
    aboutSection: {
      eyebrow: "Men haqimda va yo'lim",
      title: 'Katta maqsadli oddiy yigit',
      storyTitle: 'Mening hikoyam',
      story: [
        "Men Toshkentlik oddiy yigitman — yo'limni hech qanday tayyor aloqalarsiz, texnologiyalarga samimiy qiziqish, har kuni o'rganish ishtiyoqi va odamlarga foydali mahsulot yaratish istagi bilan boshlaganman.",
        "Bugun men AI vositalari, botlar yaratish, jarayonlarni avtomatlashtirish va kuchli raqamli mahsulotlar qurish bilan chuqur shug'ullanaman. Men uchun balandparvoz gaplar emas, halol mehnat, ochiq muloqot va har bir loyihada o'sish muhim.",
      ],
      goalLabel: 'Oldimga qo‘ygan maqsadim',
      goalTitle:
        "AI sohasida kuchli IT-tadbirkor, investor, solo-tadbirkor va tadbirkorlar mentori bo'lish",
      goalText:
        "Maqsadim sari bosqichma-bosqich borayapman: biznes uchun amaliy AI yechimlar yaratishdan — o'z texnologik mahsulotlarimga, istiqbolli g'oyalarga investitsiya kiritishga va tadbirkorlik yo'lini boshlayotganlarni qo'llab-quvvatlashga.",
      roadmapTitle: "Rivojlanish yo'l xaritasi",
      roadmap: [
        {
          period: 'Hozir',
          title: 'Amaliyot, loyihalar va mustahkam poydevor',
          desc: "AI-botlar, avtomatlashtirish, saytlar va shaxsiy brend qadoqlashni yarataman. Sifatli ish orqali ishonch va tajriba to'playman.",
        },
        {
          period: '6 oydan keyin',
          title: 'Tizim, tayyor shablonlar va ilk mahsulotlar',
          desc: "Tayyor bot shablonlari va amaliy qo'llanmalar chiqaraman, barqaror loyihalar oqimi va shaxsiy brendni kuchaytiraman.",
        },
        {
          period: '12 oydan keyin',
          title: "Kengayish va shaxsiy AI-servislar",
          desc: "AI va avtomatlashtirish asosida mustaqil raqamli mahsulotlarni ishga tushiraman, murakkab vazifalar uchun jamoa shakllantiraman.",
        },
        {
          period: '18 oydan keyin',
          title: 'IT-biznes, investitsiyalar va mentorlik',
          desc: "Barqaror texnologik biznesni rivojlantiraman, yosh IT-g'oyalarga sarmoya kiritaman va tadbirkorlarga o'sishda yordam beraman.",
        },
      ],
    },
    productsSection: {
      eyebrow: 'Mahsulotlar · Tez kunda',
      title: 'Chiqishga tayyorlanmoqda',
      subtitle: "Mustaqil boshlash uchun amaliy qo'llanmalar va tayyor shablonlar.",
      items: {
        'prod-prompt-practicum': {
          typeLabel: 'Praktikum',
          statusLabel: 'Tez kunda',
          title: "Prompt-injiniring va AI-agentlar yig'ish",
          description:
            "Tizimli promptlar mantiqi va bilimlar bazasini ulash bo'yicha qadam-baqadam amaliyot.",
          ctaLabel: 'Chiqishi haqida bilish',
        },
        'prod-tg-lead-template': {
          typeLabel: 'Shablon',
          statusLabel: 'Tez kunda',
          title: 'Arizalarni qabul qiluvchi Telegram-bot shabloni',
          description:
            "Mijozni so'rovdan o'tkazish, kontaktni tekshirish va xabar yuborishga tayyor bot tuzilmasi.",
          ctaLabel: 'Reliz haqida bilish',
        },
        'prod-ai-business-guide': {
          typeLabel: 'Qo‘llanma',
          statusLabel: 'Tez kunda',
          title: 'Kodsiz jarayonlarga AIni qanday joriy qilish mumkin',
          description:
            'Tadbirkorlar uchun qisqa qo‘llanma: avtomatlashtirishni qaysi oddiy vazifalardan boshlash kerak.',
          ctaLabel: "Ruxsat so'rash",
        },
      },
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: "Ko'p beriladigan savollar",
      items: [
        {
          q: 'Ishlab chiqish narxi qancha?',
          a: "Yakuniy narx vazifangiz va integratsiyalar hajmiga bog'liq. Ish boshlashdan oldin barcha tafsilotlarni muhokama qilamiz va yashirin to'lovlarsiz aniq narxni aytaman.",
        },
        {
          q: 'Bajarish muddati qancha?',
          a: "Muddat murakkablikka bog'liq: oddiy prototip yoki prompt sozlash tezroq bitadi, to'liq sayt yoki keng avtomatlashtirish ko'proq vaqt oladi. Aniq jadval muhokamada belgilanadi.",
        },
        {
          q: "To'lov qanday amalga oshiriladi?",
          a: "To'lov shartlari va qulay usuli loyiha boshida kelishiladi — odatda ish bosqichlariga bo'lingan holda.",
        },
        {
          q: "Ishga tushgandan keyin qo'llab-quvvatlash bormi?",
          a: "Ha, ishga tushgach tushunarli yo'riqnoma beraman, boshqaruvni tushuntiraman va texnik savollar bo'yicha aloqada qolaman.",
        },
        {
          q: 'Boshlash uchun mijozdan nima kerak?',
          a: "Vazifangizni oddiy so'zlar bilan yozib berish, qanday natija kutayotganingizni aytish va kerak bo'lsa servislarga ulash ruxsatini taqdim etish kifoya.",
        },
      ],
    },
    contactSection: {
      eyebrow: 'Aloqa va ariza',
      title: 'Vazifangizni muhokama qilamiz',
      subtitle:
        "Forma orqali ariza qoldiring yoki qulay usulda to'g'ridan-to'g'ri bog'laning.",
      directTitle: "To'g'ridan-to'g'ri aloqa",
      phoneLabel: 'Telefon',
      telegramLabel: 'Telegram',
      emailLabel: 'Elektron pochta',
      form: {
        selectedPrefix: 'Tanlangan:',
        clearSelected: 'Bekor qilish',
        nameLabel: 'Ismingiz *',
        namePlaceholder: 'Ismingizni kiriting',
        contactLabel: 'Aloqa (Telegram, telefon yoki email) *',
        contactPlaceholder: '@username yoki +998...',
        taskLabel: 'Vazifa *',
        taskPlaceholder: 'Nima qilish yoki avtomatlashtirish kerakligini qisqacha yozing...',
        consentText: "Ariza bo'yicha javob berish uchun shaxsiy ma'lumotlarni qayta ishlashga roziman",
        submitBtn: 'Ariza yuborish',
        submittingBtn: 'Yuborilmoqda...',
        successTitle: 'Ariza yuborildi',
        successText: 'Rahmat! Murojaat saqlandi (raqami:',
        anotherBtn: 'Yana bir ariza yuborish',
        consentError: "Ma'lumotlarni qayta ishlashga rozilikni belgilang",
      },
    },
    footer: {
      tagline: 'AI-botlar, avtomatlashtirish va raqamli mahsulotlar yaratish.',
      rights: 'Mirsadikov Sherzod',
    },
    assistant: {
      buttonLabel: 'AI-yordamchi',
      headerTitle: 'AI-yordamchi',
      headerSub: 'Xizmatlar va sayt bo‘yicha savollarga javob beraman',
      welcome:
        "Assalomu alaykum! Men Mirsadikov Sherzod saytining AI-yordamchisiman.\n\nXizmatlar, boshlang'ich taklif, demo-loyihalar va aloqa ma'lumotlari bo'yicha yordam beraman. Nimani bilmoqchisiz?",
      quickPrompts: [
        'Nimadan boshlagan ma’qul?',
        'Qanday xizmatlar bor?',
        'Sherzod bilan qanday bog‘lanish mumkin?',
        'Demo-loyihalarni ko‘rsat',
      ],
      placeholder: 'Savolingizni yozing...',
      typing: 'Javob yozilmoqda...',
      networkError:
        'Aloqa xatosi. Qayta urinib ko‘ring yoki Telegramga yozing: @Shavkatovich_Entrepreneur.',
    },
  },

  en: {
    nav: {
      services: 'Services',
      works: 'Works',
      about: 'About',
      contacts: 'Contacts',
    },
    theme: {
      toDark: 'Dark mode',
      toLight: 'Light mode',
    },
    hero: {
      badge: 'Mirsadikov Sherzod · AI & Automation',
      title: 'AI bots and automation for your business',
      subtitle:
        'I help companies and founders automate client communication, lead intake, daily routines, and digital branding without unnecessary complexity.',
      primaryCta: 'Message on Telegram',
      secondaryCta: 'Explore services',
      portraitCaption: 'Mirsadikov Sherzod · AI & Web',
      brandCaption: 'Personal brand & technology products',
    },
    starter: {
      eyebrow: 'Starter Offer',
      title: 'A focused first step to validate your idea',
      offerName: 'Workflow review + working AI bot or automation prototype',
      offerSummary:
        'Ideal when you want to see how AI works on your exact task before committing to a larger build.',
      includedLabel: 'What is included',
      included: [
        'Discovery call to map your current workflow or lead flow',
        'A plain-language automation blueprint without jargon',
        'Interactive prototype of a bot, assistant, or site structure',
      ],
      priceLabel: 'Price',
      priceValue: 'Agreed after a short brief',
      timelineLabel: 'Timeline',
      timelineValue: 'Confirmed after discussing scope',
      cta: 'Order starter service',
    },
    servicesSection: {
      eyebrow: 'Services',
      title: 'Clear end-to-end solutions',
      subtitle:
        'Six services in one consistent structure: short demo video, business value, deliverables, pricing, and direct request.',
      benefitLabel: 'Benefit',
      includedLabel: 'Included',
      priceLabel: 'Price',
      timelineLabel: 'Timeline',
      cta: 'Select service',
      items: {
        'srv-ai-agents': {
          title: 'AI Bots & Business Assistants',
          subtitle: 'Client Q&A, knowledge base, lead intake',
          benefit:
            'Visitors get clear answers about your services anytime while you receive structured leads automatically.',
          deliverables: [
            'System instructions designed to stay grounded in facts',
            'Integration with your FAQ, offers, and rules',
            'Forwarding contacts and task details to Telegram or CRM',
          ],
          priceFrom: 'By agreement',
          timeline: 'After discussion',
        },
        'srv-telegram-bots': {
          title: 'Telegram Bots & Mini Apps',
          subtitle: 'Booking, catalogs, forms, and notifications',
          benefit:
            'Clients pick a service, share contacts, and get confirmation right inside Telegram in a few taps.',
          deliverables: [
            'Guided button menus and contact validation',
            'Integration with Google Sheets, Calendar, or CRM',
            'Launch setup and clear usage guide',
          ],
          priceFrom: 'By agreement',
          timeline: 'After discussion',
        },
        'srv-automation': {
          title: 'Workflow Automation',
          subtitle: 'Connecting apps via API, n8n, and Make',
          benefit:
            'Eliminates manual copy-pasting between forms, spreadsheets, email, and messengers.',
          deliverables: [
            'Review of your current process and clear flow map',
            'Scenario setup via API, n8n, or Make',
            'Clear documentation and full ownership handover',
          ],
          priceFrom: 'By agreement',
          timeline: 'After discussion',
        },
        'srv-personal-brand-web': {
          title: 'Personal Brand, Website & App Creation',
          subtitle: 'Positioning, UI/UX, Next.js website or web app',
          benefit:
            'A cohesive online presence where visitors immediately grasp your value and submit requests.',
          deliverables: [
            'Clear page structure, copywriting, and visual identity',
            'Responsive Next.js website or custom web app',
            'Lead form, multi-language support, and foundational SEO',
          ],
          priceFrom: 'By agreement',
          timeline: 'After discussion',
        },
        'srv-ad-media': {
          title: 'Generative Ad Media',
          subtitle: 'Visuals, short promo clips, and audio via AI',
          benefit:
            'Helps produce cohesive visual concepts and creative assets aligned with your brand style.',
          deliverables: [
            'Key visual series tailored to your brief',
            'Short promo clips and foundational sound design',
            'Format adaptation for your target channels',
          ],
          priceFrom: 'By agreement',
          timeline: 'After discussion',
        },
        'srv-prompt-audit': {
          title: 'Prompt Audit & Optimization',
          subtitle: 'Refining existing AI flows and instructions',
          benefit:
            'Models stop drifting from rules, maintain clean output structure, and behave more predictably.',
          deliverables: [
            'Diagnosis of weak spots in existing prompts',
            'Rewritten system instructions and output schemas',
            'Test cases for ongoing verification',
          ],
          priceFrom: 'By agreement',
          timeline: 'After discussion',
        },
      },
    },
    worksSection: {
      eyebrow: 'Works',
      title: 'Demo Projects & Blueprints',
      subtitle:
        'Examples of how bots, automations, and web platforms are engineered — honestly, without inflated numbers.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'ai-agents', label: 'AI Agents' },
        { id: 'telegram-bots', label: 'Telegram Bots' },
        { id: 'automation', label: 'Automation' },
        { id: 'web-brand', label: 'Brand & Web' },
      ],
      taskLabel: 'Task',
      solutionLabel: 'Solution',
      capabilitiesLabel: 'What it can do',
      detailsBtn: 'Details',
      empty: 'No demo projects match this filter yet.',
      modalPromptTitle: 'Logic & Prompt Approach',
      modalStackTitle: 'Stack',
      modalClose: 'Close',
      modalDiscuss: 'Build something similar',
      items: {
        'demo-ai-lead-assistant': {
          title: 'AI Assistant for Client Consultation & Lead Intake',
          categoryLabel: 'AI Agents',
          task: 'Demonstrate how an AI assistant answers common questions from a knowledge base and gathers a clear brief before handoff.',
          solution:
            'Built a multi-step prompt prototype grounded in verified content with structured data forwarding.',
          capabilities: [
            'Answers service and workflow questions 24/7',
            'Clarifies project scope and preferred contact method',
            'Sends structured requests directly to Telegram or CRM',
          ],
          promptApproach:
            'Role-based system instructions with hallucination guards and output schema checks.',
        },
        'demo-tg-booking-bot': {
          title: 'Telegram Bot for Online Booking & Lead Capture',
          categoryLabel: 'Telegram Bots',
          task: 'Show seamless consultation booking inside Telegram without back-and-forth messaging.',
          solution:
            'Implemented inline button selection for services and time slots plus instant owner notifications.',
          capabilities: [
            'Step-by-step service and slot selection',
            'Phone or Telegram validation before submission',
            'Instant lead alert in the owner chat',
          ],
          promptApproach:
            'Deterministic state machine for booking steps paired with an AI layer for open questions.',
        },
        'demo-content-automation': {
          title: 'Automated Content & CRM Workflow Pipeline',
          categoryLabel: 'Automation',
          task: 'Eliminate manual copying of drafts and leads between spreadsheets and messengers.',
          solution:
            'Connected a webhook pipeline that formats incoming notes for each channel and logs tasks automatically.',
          capabilities: [
            'Receives drafts or leads via webhook triggers',
            'Formats copy cleanly for target channels',
            'Notifies the team in Telegram on completion',
          ],
          promptApproach: 'Prompt chaining: key points → channel formatting → clarity pass.',
        },
        'demo-personal-brand-platform': {
          title: 'Personal Brand Platform with Built-in AI Assistant',
          categoryLabel: 'Brand & Web',
          task: 'Unite portfolio, service video demos, AI consultation, and lead management in one fast web app.',
          solution:
            'Engineered on Next.js & TypeScript with Light/Dark themes, UZ/RU/EN localization, and token-protected admin.',
          capabilities: [
            'Instant language and theme switching',
            'Catalog-grounded AI assistant for visitor Q&A',
            'Protected admin dashboard for incoming leads',
          ],
          promptApproach: 'Deterministic core + optional LLM strictly bounded to verified catalog facts.',
        },
      },
    },
    processSection: {
      eyebrow: 'How we work',
      title: 'Four clear steps from idea to launch',
      subtitle: 'A transparent workflow without unnecessary jargon.',
      steps: [
        {
          num: '01',
          title: 'Request',
          desc: 'Share your name, contact, and a brief note about your task via the form or Telegram.',
        },
        {
          num: '02',
          title: 'Discussion',
          desc: 'We clarify your goal, align on deliverables, honest pricing, and a realistic schedule.',
        },
        {
          num: '03',
          title: 'Development',
          desc: 'I build the AI bot, automation, media, or site and share working milestones along the way.',
        },
        {
          num: '04',
          title: 'Launch & Support',
          desc: 'I hand over access, explain how everything works, and stay available for follow-up questions.',
        },
      ],
    },
    aboutSection: {
      eyebrow: 'About Me & My Path',
      title: 'A simple guy with big ambitions',
      storyTitle: 'My Story',
      story: [
        'I am an ordinary guy from Tashkent who started with no shortcuts — just genuine curiosity about technology, a habit of learning every day, and a drive to build tools that are truly useful.',
        'Today I focus deeply on AI systems, bots, automation, and building thoughtful digital products. What matters to me is not empty hype, but honest craft, clear communication, and steady growth with every project.',
      ],
      goalLabel: 'The Goal I Am Working Toward',
      goalTitle:
        'To become a leading IT entrepreneur, investor, AI solopreneur, and mentor to fellow founders',
      goalText:
        'I am building this path step by step: from hands-on AI solutions for businesses today to owning technology products, investing in promising ventures, and mentoring entrepreneurs along the way.',
      roadmapTitle: 'Growth Roadmap',
      roadmap: [
        {
          period: 'Now',
          title: 'Practice, craftsmanship & strong foundation',
          desc: 'Building AI bots, automations, websites, and personal brands while earning trust through honest execution.',
        },
        {
          period: 'In 6 months',
          title: 'Systems, templates & first digital products',
          desc: 'Releasing practical bot templates and guides while strengthening my personal brand and steady project flow.',
        },
        {
          period: 'In 12 months',
          title: 'Scaling & proprietary AI services',
          desc: 'Launching independent AI-driven products and assembling a reliable team for larger business builds.',
        },
        {
          period: 'In 18 months',
          title: 'IT business, angel investing & mentorship',
          desc: 'Growing a sustainable tech business, backing early IT ideas, and mentoring emerging entrepreneurs.',
        },
      ],
    },
    productsSection: {
      eyebrow: 'Products · Coming Soon',
      title: 'In preparation',
      subtitle: 'Practical guides and ready-to-use templates for getting started faster.',
      items: {
        'prod-prompt-practicum': {
          typeLabel: 'Workshop',
          statusLabel: 'Soon',
          title: 'Prompt Engineering & Building AI Agents',
          description:
            'Step-by-step walkthrough of system prompt architecture and connecting a knowledge base.',
          ctaLabel: 'Notify me at launch',
        },
        'prod-tg-lead-template': {
          typeLabel: 'Template',
          statusLabel: 'Soon',
          title: 'Telegram Lead Intake Bot Template',
          description:
            'Clean bot structure with guided client questions, contact checks, and instant alerts.',
          ctaLabel: 'Get release updates',
        },
        'prod-ai-business-guide': {
          typeLabel: 'Guide',
          statusLabel: 'Soon',
          title: 'Adopting AI in Workflows Without Code',
          description:
            'A concise handbook for founders on choosing simple, practical tasks to automate first.',
          ctaLabel: 'Request early access',
        },
      },
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      items: [
        {
          q: 'How much does a project cost?',
          a: 'Pricing depends on your specific task and integrations. We clarify the details beforehand so you know the exact cost with no hidden fees.',
        },
        {
          q: 'How long does development take?',
          a: 'Timelines depend on complexity: a focused prototype or prompt setup takes less time than a full website or multi-step automation. We agree on a clear schedule upfront.',
        },
        {
          q: 'How does payment work?',
          a: 'Payment terms and convenient methods are agreed individually before starting, typically structured around clear milestones.',
        },
        {
          q: 'Do you provide support after launch?',
          a: 'Yes, you receive a clear guide upon launch and I stay available to help with questions or future improvements.',
        },
        {
          q: 'What do you need from me to get started?',
          a: 'Simply describe your goal in plain words, what result you want to achieve, and provide access to any tools needed for integration.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Contacts & Request',
      title: 'Let us discuss your task',
      subtitle: 'Submit the form below or reach out directly via Telegram, phone, or email.',
      directTitle: 'Direct contacts',
      phoneLabel: 'Phone',
      telegramLabel: 'Telegram',
      emailLabel: 'Email',
      form: {
        selectedPrefix: 'Selected:',
        clearSelected: 'Clear',
        nameLabel: 'Name *',
        namePlaceholder: 'Your name',
        contactLabel: 'Contact (Telegram, phone, or email) *',
        contactPlaceholder: '@username or +998...',
        taskLabel: 'Task *',
        taskPlaceholder: 'Briefly describe what you want to build or automate...',
        consentText: 'I agree to the processing of my personal data to respond to this inquiry',
        submitBtn: 'Send request',
        submittingBtn: 'Sending...',
        successTitle: 'Request received',
        successText: 'Thank you! Saved with reference ID:',
        anotherBtn: 'Send another request',
        consentError: 'Please confirm consent to data processing',
      },
    },
    footer: {
      tagline: 'AI bots, automation, and digital product creation.',
      rights: 'Mirsadikov Sherzod',
    },
    assistant: {
      buttonLabel: 'AI Assistant',
      headerTitle: 'AI Assistant',
      headerSub: 'Answers questions about services and workflow',
      welcome:
        'Hello! I am the AI assistant on Mirsadikov Sherzod’s site.\n\nI can help you explore services, the starter offer, demo projects, and direct contacts. What would you like to know?',
      quickPrompts: [
        'Where should I start?',
        'What services do you offer?',
        'How can I contact Sherzod?',
        'Show demo projects',
      ],
      placeholder: 'Ask a question...',
      typing: 'Typing reply...',
      networkError:
        'Temporary connection error. Please retry or message @Shavkatovich_Entrepreneur on Telegram.',
    },
  },
};
