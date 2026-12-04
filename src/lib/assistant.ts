import type { CaseStudy, Locale, ProductOffering, ServiceItem } from '@/types';

export interface AssistantHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export interface AssistantAction {
  type: 'select_offering' | 'scroll' | 'external';
  label: string;
  href?: string;
  format?: 'service' | 'product';
  offeringId?: string;
  offeringTitle?: string;
}

export interface AssistantReply {
  reply: string;
  source: 'llm' | 'knowledge_base';
  action?: AssistantAction;
}

const CONTACTS = {
  phone: '+998952251122',
  email: 'mirsadikov@mail.ru',
  telegramHandle: '@Shavkatovich_Entrepreneur',
  telegramUrl: 'https://t.me/Shavkatovich_Entrepreneur',
};

function buildCatalogContext(
  services: ServiceItem[],
  products: ProductOffering[],
  cases: CaseStudy[]
): string {
  const serviceLines = services
    .map(
      (s) =>
        `- ${s.title} (${s.subtitle}): польза — ${s.benefit ?? s.description}. Входит: ${s.deliverables.join('; ')}. Цена: ${s.priceFrom}, срок: ${s.timeline}.`
    )
    .join('\n');

  const productLines = products
    .map((p) => `- ${p.typeLabel}: «${p.title}» (${p.statusLabel}). ${p.description}`)
    .join('\n');

  const caseLines = cases
    .map(
      (c) =>
        `- [${c.categoryLabel}] ${c.title}: задача — ${c.task}; решение — ${c.solution}; что умеет: ${(c.capabilities ?? []).join('; ')}`
    )
    .join('\n');

  return [
    'Специалист: Mirsadikov Sherzod — разработка ИИ-ботов, Telegram-ботов, автоматизации процессов, генеративного медиа, а также создание личного бренда, сайтов и приложений.',
    `Услуги:\n${serviceLines}`,
    `Продукты «Скоро»:\n${productLines}`,
    `Демо-проекты:\n${caseLines}`,
    `Контакты: телефон ${CONTACTS.phone}, email ${CONTACTS.email}, Telegram ${CONTACTS.telegramHandle} (${CONTACTS.telegramUrl}).`,
    'Правило честности: не выдумывать клиентов, отзывы, проценты, скидки и вымышленные сроки. Итоговая стоимость и сроки определяются после короткого обсуждения задачи.',
  ].join('\n\n');
}

async function tryExternalLlm(
  message: string,
  locale: Locale,
  history: AssistantHistoryItem[],
  context: string
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const baseUrl = (
    process.env.OPENAI_BASE_URL?.trim() || 'https://api.openai.com/v1'
  ).replace(/\/+$/, '');
  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  const langLabel =
    locale === 'uz' ? "O'zbek (lotin)" : locale === 'en' ? 'English' : 'Русский';

  const systemPrompt = [
    'Ты — дружелюбный и честный ИИ-помощник на сайте Mirsadikov Sherzod.',
    `Отвечай на языке интерфейса пользователя (${langLabel}), кратко и простым языком без сложного жаргона.`,
    'Опирайся ТОЛЬКО на факты из контекста ниже. Категорически запрещено выдумывать клиентов, отзывы, проценты, скидки или фиксированные цены, которых нет в контексте.',
    '',
    'КОНТЕКСТ:',
    context,
  ].join('\n');

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.25,
        max_tokens: 420,
        messages: [
          { role: 'system', content: systemPrompt },
          ...history.slice(-8),
          { role: 'user', content: message },
        ],
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    return content && content.length > 0 ? content : null;
  } catch {
    return null;
  }
}

function hasAny(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

function localizedFallback(
  locale: Locale,
  ruText: string,
  uzText: string,
  enText: string
): string {
  if (locale === 'uz') return uzText;
  if (locale === 'en') return enText;
  return ruText;
}

function formatServiceReply(
  service: ServiceItem,
  locale: Locale
): AssistantReply {
  if (locale === 'uz') {
    return {
      source: 'knowledge_base',
      reply: `**«${service.title}»** yo'nalishi bo'yicha:\n${service.benefit ?? service.description}\n\n• Tarkibi: ${service.deliverables.join('; ')}\n• Narx va muddat: vazifangizni qisqa muhokama qilgandan so'ng aniq belgilanadi.`,
      action: {
        type: 'select_offering',
        format: 'service',
        offeringId: service.id,
        offeringTitle: service.title,
        label: 'Ariza qoldirish →',
      },
    };
  }
  if (locale === 'en') {
    return {
      source: 'knowledge_base',
      reply: `About **${service.title}**:\n${service.benefit ?? service.description}\n\n• Included: ${service.deliverables.join('; ')}\n• Price & timeline: defined honestly after a quick review of your task.`,
      action: {
        type: 'select_offering',
        format: 'service',
        offeringId: service.id,
        offeringTitle: service.title,
        label: 'Request this service →',
      },
    };
  }
  return {
    source: 'knowledge_base',
    reply: [
      `По услуге **«${service.title}»**:`,
      `${service.benefit ?? service.description}`,
      '',
      `• Что входит: ${service.deliverables.join('; ')}`,
      `• Стоимость и срок: обсуждаются индивидуально после короткого разбора вашей задачи.`,
    ].join('\n'),
    action: {
      type: 'select_offering',
      format: 'service',
      offeringId: service.id,
      offeringTitle: service.title,
      label: 'Выбрать услугу →',
    },
  };
}

function buildDeterministicReply(
  message: string,
  locale: Locale,
  services: ServiceItem[],
  products: ProductOffering[],
  cases: CaseStudy[]
): AssistantReply {
  const q = message.toLowerCase();
  const findService = (id: string) => services.find((s) => s.id === id);

  // 1. Контакты
  if (
    hasAny(q, [
      'контакт',
      'номер',
      'телефон',
      'звон',
      'почт',
      'email',
      'телеграм',
      'telegram',
      'aloqa',
      'raqam',
      'contact',
      'phone',
    ]) &&
    !hasAny(q, ['бот', 'bot', 'mini app'])
  ) {
    return {
      source: 'knowledge_base',
      reply: localizedFallback(
        locale,
        `Связаться с Шерзодом можно напрямую:\n• Telegram: **${CONTACTS.telegramHandle}**\n• Телефон: **${CONTACTS.phone}**\n• Почта: **${CONTACTS.email}**`,
        `Sherzod bilan bog'lanish:\n• Telegram: **${CONTACTS.telegramHandle}**\n• Telefon: **${CONTACTS.phone}**\n• Email: **${CONTACTS.email}**`,
        `Direct contacts:\n• Telegram: **${CONTACTS.telegramHandle}**\n• Phone: **${CONTACTS.phone}**\n• Email: **${CONTACTS.email}**`
      ),
      action: {
        type: 'external',
        href: CONTACTS.telegramUrl,
        label:
          locale === 'uz'
            ? 'Telegramga yozish →'
            : locale === 'en'
              ? 'Message on Telegram →'
              : 'Написать в Telegram →',
      },
    };
  }

  // 2. Цены, оплата и сроки
  if (
    hasAny(q, [
      'цен',
      'стоим',
      'прайс',
      'сколько',
      'оплат',
      'срок',
      'быстро',
      'долго',
      'narx',
      'muddat',
      'qancha',
      'price',
      'cost',
      'timeline',
      'payment',
    ])
  ) {
    return {
      source: 'knowledge_base',
      reply: localizedFallback(
        locale,
        'Я работаю без шаблонных накруток: итоговая стоимость, сроки и удобный способ оплаты определяются честно после короткого обсуждения вашей задачи.\n\nЕсть также **Стартовое предложение** — быстрый первый шаг (разбор задачи + прототип решения), чтобы вы увидели работу системы в деле.',
        "Narx va muddatlar vazifangiz hajmiga qarab qisqa muhokamadan so'ng aniq belgilanadi — ortiqcha va'dalarsiz.\n\nBirinchi qadam sifatida **Boshlang'ich taklif** (vazifa tahlili + prototip) mavjud.",
        'Pricing, timeline, and payment format are agreed transparently after a quick discussion of your requirements.\n\nYou can also start with the **Starter Offer** — a focused first step with scope review and prototype.'
      ),
      action: {
        type: 'scroll',
        href: '#starter',
        label:
          locale === 'uz'
            ? "Boshlang'ich taklif →"
            : locale === 'en'
              ? 'Starter Offer →'
              : 'Смотреть стартовое предложение →',
      },
    };
  }

  // 3. Личный бренд, сайт, приложение
  if (hasAny(q, ['бренд', 'сайт', 'приложен', 'веб', 'sayt', 'ilova', 'brand', 'website', 'app'])) {
    const srv = findService('srv-personal-brand-web');
    if (srv) return formatServiceReply(srv, locale);
  }

  // 4. Telegram-боты
  if (hasAny(q, ['телеграм', 'telegram', 'тг', 'tg', 'бот', 'bot', 'mini app', 'запис'])) {
    const srv = findService('srv-telegram-bots');
    if (srv) return formatServiceReply(srv, locale);
  }

  // 5. ИИ-агенты
  if (
    hasAny(q, ['агент', 'ассистент', 'ии', 'ai', 'rag', 'поддержк', 'консульт', 'yordamchi']) &&
    !hasAny(q, ['курс', 'гайд', 'практикум', 'шаблон', 'kurs', 'course'])
  ) {
    const srv = findService('srv-ai-agents');
    if (srv) return formatServiceReply(srv, locale);
  }

  // 6. Автоматизация
  if (hasAny(q, ['автомат', 'рутин', 'n8n', 'make', 'crm', 'интеграц', 'api', 'avtomat'])) {
    const srv = findService('srv-automation');
    if (srv) return formatServiceReply(srv, locale);
  }

  // 7. Медиа
  if (hasAny(q, ['медиа', 'реклам', 'видео', 'аудио', 'креатив', 'media', 'reklama', 'video'])) {
    const srv = findService('srv-ad-media');
    if (srv) return formatServiceReply(srv, locale);
  }

  // 8. Промпт-аудит
  if (hasAny(q, ['промпт', 'prompt', 'аудит', 'audit', 'настройк'])) {
    const srv = findService('srv-prompt-audit');
    if (srv) return formatServiceReply(srv, locale);
  }

  // 9. Работы / Демо-проекты
  if (hasAny(q, ['работ', 'демо', 'проект', 'пример', 'портфол', 'loyiha', 'demo', 'work'])) {
    const list = cases.slice(0, 4).map((c) => `• ${c.title}`).join('\n');
    return {
      source: 'knowledge_base',
      reply: localizedFallback(
        locale,
        `На сайте собраны 4 демо-проекта (с честным описанием задачи, решения и возможностей):\n${list}`,
        `Saytda 4 ta demo-loyiha jamlangan (vazifa, yechim va imkoniyatlari bilan):\n${list}`,
        `Here are 4 honest demo projects showcasing architecture and capabilities:\n${list}`
      ),
      action: {
        type: 'scroll',
        href: '#works',
        label:
          locale === 'uz'
            ? 'Demo-loyihalarni ko‘rish →'
            : locale === 'en'
              ? 'View demo projects →'
              : 'Смотреть демо-проекты →',
      },
    };
  }

  // 10. Продукты «Скоро»
  if (hasAny(q, ['курс', 'продукт', 'скоро', 'шаблон', 'гайд', 'практикум', 'mahsulot', 'product'])) {
    const list = products.map((p) => `• ${p.typeLabel}: «${p.title}»`).join('\n');
    return {
      source: 'knowledge_base',
      reply: localizedFallback(
        locale,
        `В разделе «Скоро» готовятся к выходу:\n${list}\n\nМожете оставить контакт в форме — сообщу, когда материалы будут готовы.`,
        `«Tez kunda» bo'limida tayyorlanmoqda:\n${list}`,
        `Upcoming materials in the "Coming Soon" section:\n${list}`
      ),
      action: {
        type: 'scroll',
        href: '#products',
        label:
          locale === 'uz'
            ? 'Mahsulotlarga o‘tish →'
            : locale === 'en'
              ? 'View upcoming items →'
              : 'Перейти к разделу →',
      },
    };
  }

  // Fallback
  return {
    source: 'knowledge_base',
    reply: localizedFallback(
      locale,
      'Я помогу разобраться, чем Шерзод может быть полезен вашему бизнесу: ИИ-боты, Telegram-боты, автоматизация процессов, генеративное медиа, аудит промптов или создание личного бренда и сайта.\n\nОпишите коротко вашу задачу — или напишите напрямую в Telegram.',
      "Men Sherzod biznesingizga qanday yordam bera olishini tushuntirib beraman: AI-botlar, Telegram-botlar, jarayonlarni avtomatlashtirish, reklama mediasi, prompt sozlash hamda shaxsiy brend va sayt yaratish.\n\nVazifangizni qisqacha yozing yoki Telegramga murojaat qiling.",
      'I can help you explore how Sherzod can assist with AI bots, Telegram bots, process automation, generative media, prompt audits, or personal brand websites & apps.\n\nBriefly share your task or message directly on Telegram.'
    ),
    action: {
      type: 'scroll',
      href: '#contacts',
      label:
        locale === 'uz'
          ? 'Ariza qoldirish →'
          : locale === 'en'
            ? 'Leave a request →'
            : 'Оставить заявку →',
    },
  };
}

export async function generateAssistantReply(params: {
  message: string;
  locale?: Locale;
  history: AssistantHistoryItem[];
  services: ServiceItem[];
  products: ProductOffering[];
  cases: CaseStudy[];
}): Promise<AssistantReply> {
  const { message, locale = 'ru', history, services, products, cases } = params;
  const deterministic = buildDeterministicReply(
    message,
    locale,
    services,
    products,
    cases
  );

  const context = buildCatalogContext(services, products, cases);
  const llmReply = await tryExternalLlm(message, locale, history, context);

  if (llmReply) {
    return {
      reply: llmReply,
      source: 'llm',
      action: deterministic.action,
    };
  }

  return deterministic;
}
