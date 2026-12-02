import type { CaseStudy, ProductOffering, ServiceItem } from '@/types';

export interface AssistantHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export interface AssistantAction {
  type: 'select_offering' | 'scroll';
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

const PROMO_SUMMARY =
  'Сейчас действует акция на 1 месяц (до 2 января 2027): вместо стандартной стоимости $499 все услуги доступны по цене до $100 (от $49 до $95).';

function buildCatalogContext(
  services: ServiceItem[],
  products: ProductOffering[],
  cases: CaseStudy[]
): string {
  const serviceLines = services
    .map(
      (s) =>
        `- ${s.title} (${s.subtitle}): акционная цена ${s.priceFrom} вместо ${s.originalPrice ?? '$499'}, срок ${s.timeline}. Входит: ${s.deliverables.join('; ')}`
    )
    .join('\n');

  const productLines = products
    .map(
      (p) =>
        `- ${p.typeLabel}: «${p.title}» (${p.statusLabel}). ${p.description}`
    )
    .join('\n');

  const caseLines = cases
    .map(
      (c) =>
        `- [${c.categoryLabel}] ${c.title}: результат — ${c.result} (метрики: ${c.metrics.map((m) => `${m.label}: ${m.value}`).join(', ')})`
    )
    .join('\n');

  return [
    'Специалист: Mirsadikov Sherzod — промпт-инжиниринг, ИИ-агенты, Telegram-боты, автоматизация бизнес-процессов, генеративное рекламное медиа.',
    `Акция: ${PROMO_SUMMARY}`,
    `Услуги:\n${serviceLines}`,
    `Продукты и курсы:\n${productLines}`,
    `Кейсы:\n${caseLines}`,
    "Контакты: основной номер +998994894049, дополнительный личный номер +998770013334, номер помощника +998952251122, почта mirsadikov@mail.ru и sher27031993god@gmail.com, Instagram @001_sher.aka_official, адрес офиса: Город Ташкент, Шайхонтохурский район, улица Bog'ko'cha 20.",
    'Как заказать: клиент может нажать «Заказать» на любой услуге или заполнить форму заявки внизу страницы (#lead-form). Ответ обычно в течение рабочего дня.',
  ].join('\n\n');
}

async function tryExternalLlm(
  message: string,
  history: AssistantHistoryItem[],
  context: string
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const baseUrl = (
    process.env.OPENAI_BASE_URL?.trim() || 'https://api.openai.com/v1'
  ).replace(/\/+$/, '');
  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  const systemPrompt = [
    'Ты — дружелюбный, профессиональный ИИ-помощник на сайте Mirsadikov Sherzod.',
    'Отвечай кратко, по делу (2–5 предложений или аккуратный список), на языке пользователя (по умолчанию на русском).',
    'Опирайся ТОЛЬКО на факты из контекста ниже. Не выдумывай несуществующие услуги, цены или гарантии.',
    'Когда речь о стоимости, подчёркивай текущую акцию на 1 месяц: обычная цена $499, сейчас любая услуга стоит меньше $100 (от $49 до $95).',
    'В конце при необходимости предлагай перейти к форме заявки на сайте.',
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
        temperature: 0.3,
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

function formatServiceResponse(service: ServiceItem): AssistantReply {
  return {
    source: 'knowledge_base',
    reply: [
      `По направлению **«${service.title}»**:`,
      `${service.description}`,
      '',
      `• Что входит: ${service.deliverables.join('; ')}`,
      `• Срок: ${service.timeline}`,
      `• Стоимость по акции (1 месяц): **${service.priceFrom}** вместо ${service.originalPrice ?? '$499'}.`,
    ].join('\n'),
    action: {
      type: 'select_offering',
      format: 'service',
      offeringId: service.id,
      offeringTitle: service.title,
      label: `Заказать (${service.priceFrom}) →`,
    },
  };
}

function buildDeterministicReply(
  message: string,
  services: ServiceItem[],
  products: ProductOffering[],
  cases: CaseStudy[]
): AssistantReply {
  const q = message.toLowerCase();

  const findService = (id: string) => services.find((s) => s.id === id);

  // 1. Цены и акция
  if (
    hasAny(q, [
      'цен',
      'стоим',
      'прайс',
      'сколько',
      'акци',
      'скидк',
      '499',
      '100',
      '$',
      'доллар',
      'дешев',
      'бюджет',
    ])
  ) {
    const list = services
      .map(
        (s) =>
          `• ${s.title} — **${s.priceFrom}** (вместо ${s.originalPrice ?? '$499'}, ${s.timeline})`
      )
      .join('\n');

    return {
      source: 'knowledge_base',
      reply: `${PROMO_SUMMARY}\n\nАктуальный прайс на время акции:\n${list}\n\nНапишите, какая задача у вас в приоритете — подскажу оптимальный вариант.`,
      action: {
        type: 'scroll',
        href: '#services',
        label: 'Посмотреть все услуги →',
      },
    };
  }

  // 2. Telegram-боты
  if (hasAny(q, ['телеграм', 'telegram', 'тг', 'tg', 'бот', 'mini app', 'запис'])) {
    const srv = findService('srv-telegram-bots');
    if (srv) return formatServiceResponse(srv);
  }

  // 3. ИИ-агенты / чат-ассистенты / RAG
  if (
    hasAny(q, [
      'агент',
      'ассистент',
      'квалификац',
      'rag',
      'база знаний',
      'поддержк',
      'нейросет',
      'ии',
      'ai',
    ]) &&
    !hasAny(q, ['курс', 'обучен', 'гайд', 'практикум', 'шаблон'])
  ) {
    const srv = findService('srv-ai-agents');
    if (srv) return formatServiceResponse(srv);
  }

  // 4. Автоматизация процессов / CRM / n8n / Make
  if (hasAny(q, ['автоматиз', 'рутин', 'n8n', 'make', 'crm', 'интеграц', 'api', 'конвейер'])) {
    const srv = findService('srv-automation');
    if (srv) return formatServiceResponse(srv);
  }

  // 5. Рекламное медиа / креативы
  if (
    hasAny(q, [
      'медиа',
      'реклам',
      'видео',
      'аудио',
      'креатив',
      'визуал',
      'midjourney',
      'flux',
      'runway',
      'suno',
      'ролик',
    ])
  ) {
    const srv = findService('srv-ad-media');
    if (srv) return formatServiceResponse(srv);
  }

  // 6. Промпт-инжиниринг / аудит
  if (hasAny(q, ['промпт', 'prompt', 'аудит', 'оптимиз', 'галлюцин'])) {
    const srv = findService('srv-prompt-audit');
    if (srv) return formatServiceResponse(srv);
  }

  // 7. Продукты, курсы, практикум, шаблон, гайд
  if (hasAny(q, ['курс', 'продукт', 'практикум', 'шаблон', 'гайд', 'обучен', 'предзапис'])) {
    const items = products
      .map((p) => `• ${p.typeLabel}: «${p.title}» (${p.statusLabel})`)
      .join('\n');
    return {
      source: 'knowledge_base',
      reply: `В разделе «Продукты и курсы» доступны:\n${items}\n\nВы можете записаться в раннюю предзапись или запросить доступ прямо через форму.`,
      action: {
        type: 'scroll',
        href: '#products',
        label: 'Перейти к продуктам →',
      },
    };
  }

  // 8. Кейсы и результаты
  if (hasAny(q, ['кейс', 'портфолио', 'пример', 'результат', 'работ'])) {
    const summary = cases
      .slice(0, 4)
      .map((c) => `• [${c.categoryLabel}] ${c.title} — ${c.result}`)
      .join('\n');
    return {
      source: 'knowledge_base',
      reply: `Вот ключевые реализованные кейсы:\n${summary}\n\nНажмите на любой кейс в разделе портфолио, чтобы открыть архитектуру промпта, стек и метрики.`,
      action: {
        type: 'scroll',
        href: '#cases',
        label: 'Смотреть кейсы →',
      },
    };
  }

  // 9. Сроки, порядок работы, заявка и контакты
  if (
    hasAny(q, [
      'контакт',
      'номер',
      'телефон',
      'звон',
      'почт',
      'email',
      'адрес',
      'офис',
      'инста',
      'instagram',
      'ташкент',
      'помощник',
      'связ',
    ])
  ) {
    return {
      source: 'knowledge_base',
      reply: [
        'Вот прямые контакты Mirsadikov Sherzod:',
        '• Основной номер: **+998994894049**',
        '• Дополнительный личный номер: **+998770013334**',
        '• Номер помощника: **+998952251122**',
        '• Почта: mirsadikov@mail.ru · sher27031993god@gmail.com',
        '• Instagram: **001_sher.aka_official**',
        "• Офис: Город Ташкент, Шайхонтохурский район, улица Bog'ko'cha 20",
      ].join('\n'),
      action: {
        type: 'scroll',
        href: '#about',
        label: 'Открыть раздел контактов →',
      },
    };
  }

  if (hasAny(q, ['срок', 'быстро', 'долго', 'как начать', 'заказ', 'заявк'])) {
    return {
      source: 'knowledge_base',
      reply:
        'Стандартные сроки запуска: от 2–4 дней (промпт-аудит и рекламное медиа) до 5–7 дней (Telegram-боты и ИИ-агенты).\n\nОставьте контакты и краткое описание задачи в форме ниже или позвоните по номеру **+998994894049** (помощник: **+998952251122**). Сейчас действует акция 1 месяц — любая услуга от $49 до $95 вместо $499.',
      action: {
        type: 'scroll',
        href: '#lead-form',
        label: 'Оставить заявку →',
      },
    };
  }

  // 10. Приветствие
  if (hasAny(q, ['привет', 'здравств', 'добрый', 'салом', 'hello', 'hi'])) {
    return {
      source: 'knowledge_base',
      reply:
        'Здравствуйте! Я ИИ-помощник Mirsadikov Sherzod. Подскажу по разработке ИИ-агентов, Telegram-ботов, автоматизации и рекламного медиа.\n\nСейчас идёт акция на 1 месяц: все услуги стоят меньше $100 (от $49 до $95) вместо $499. Что именно вы хотите автоматизировать или узнать?',
    };
  }

  // Fallback
  return {
    source: 'knowledge_base',
    reply:
      'Я могу подробно рассказать про услуги (ИИ-агенты, Telegram-боты, автоматизация, рекламное медиа, промпт-аудит), показать реализованные кейсы или подсказать по текущей акции: на 1 месяц все услуги доступны от $49 до $95 вместо $499.\n\nОпишите вашу задачу своими словами или оставьте заявку — подберём решение.',
    action: {
      type: 'scroll',
      href: '#lead-form',
      label: 'Обсудить задачу →',
    },
  };
}

export async function generateAssistantReply(params: {
  message: string;
  history: AssistantHistoryItem[];
  services: ServiceItem[];
  products: ProductOffering[];
  cases: CaseStudy[];
}): Promise<AssistantReply> {
  const { message, history, services, products, cases } = params;
  const deterministic = buildDeterministicReply(
    message,
    services,
    products,
    cases
  );

  const context = buildCatalogContext(services, products, cases);
  const llmReply = await tryExternalLlm(message, history, context);

  if (llmReply) {
    return {
      reply: llmReply,
      source: 'llm',
      action: deterministic.action,
    };
  }

  return deterministic;
}
