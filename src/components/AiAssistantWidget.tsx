'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Send, X, Sparkles, ArrowRight } from 'lucide-react';
import type { AssistantAction, AssistantReply } from '@/lib/assistant';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  action?: AssistantAction;
}

interface AiAssistantWidgetProps {
  onSelectOffering: (offering: {
    format: 'service' | 'product';
    id: string;
    title: string;
  }) => void;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Здравствуйте! Я ИИ-помощник Mirsadikov Sherzod.\n\nПомогу выбрать услугу, расскажу о сроках и кейсах. Сейчас действует **акция 1 месяц**: все услуги под ключ стоят до $100 (от $49 до $95) вместо $499.',
};

const QUICK_PROMPTS = [
  'Какие сейчас цены?',
  'Расскажи про акцию',
  'Нужен Telegram-бот',
  'Какие есть кейсы?',
];

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1em]">
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={partIdx} className="font-semibold text-ink">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </span>
    );
  });
}

export function AiAssistantWidget({ onSelectOffering }: AiAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendQuestion = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextMessages
            .filter((m) => m.id !== 'welcome')
            .slice(-8)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as Partial<AssistantReply> & {
        error?: string;
      };

      const replyContent =
        res.ok && data.reply
          ? data.reply
          : data.error ||
            'Не удалось получить ответ прямо сейчас. Вы можете оставить заявку в форме на сайте.';

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: replyContent,
          action: res.ok ? data.action : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-err-${Date.now()}`,
          role: 'assistant',
          content:
            'Временный сбой сети. Попробуйте задать вопрос ещё раз или оставьте контакты в форме заявки ниже.',
          action: {
            type: 'scroll',
            href: '#lead-form',
            label: 'Перейти к заявке →',
          },
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action: AssistantAction) => {
    if (
      action.type === 'select_offering' &&
      action.format &&
      action.offeringId &&
      action.offeringTitle
    ) {
      setIsOpen(false);
      onSelectOffering({
        format: action.format,
        id: action.offeringId,
        title: action.offeringTitle,
      });
      return;
    }

    if (action.href) {
      setIsOpen(false);
      const targetId = action.href.replace(/^#/, '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="ИИ-помощник Mirsadikov Sherzod"
          className="flex h-[500px] max-h-[calc(100vh-2rem)] w-[370px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sky-lg"
        >
          {/* Шапка чата */}
          <div className="flex items-center justify-between border-b border-sky-500/20 bg-gradient-to-r from-sky-600 to-blue-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">
                  ИИ-помощник
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-sky-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span>Онлайн · Вопросы и расчёт стоимости</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-sky-100 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              aria-label="Закрыть чат помощника"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Промо-строка */}
          <div className="flex items-center gap-1.5 border-b border-sky-100 bg-sky-50 px-4 py-2 text-[11px] font-bold text-sky-700">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Акция 1 месяц: услуги до $100 вместо $499</span>
          </div>

          {/* Сообщения */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F4F9FF] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-gradient-to-r from-sky-600 to-blue-600 font-medium text-white shadow-sm'
                      : 'rounded-bl-sm border border-sky-200/80 bg-white text-ink-secondary shadow-sm'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <span>{msg.content}</span>
                  ) : (
                    <div className="space-y-1">
                      {renderFormattedText(msg.content)}
                    </div>
                  )}
                </div>

                {msg.action && (
                  <button
                    type="button"
                    onClick={() => handleAction(msg.action!)}
                    className="mt-1.5 inline-flex items-center gap-1 rounded-lg border border-accent/30 bg-surface px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent-soft"
                  >
                    <span>{msg.action.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-line bg-surface px-3.5 py-2.5 text-xs text-ink-muted">
                  Печатает ответ…
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Поле ввода */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-surface p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Задайте вопрос по услугам или ценам..."
              maxLength={1000}
              className="flex-1 rounded-lg border border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Отправить вопрос"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink text-surface transition-colors hover:bg-accent disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Открыть ИИ-помощника"
          className="group flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-gradient-to-r from-sky-600 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sky-lg transition-all hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </span>
          <Bot className="h-4 w-4" />
          <span>ИИ-помощник</span>
        </button>
      )}
    </div>
  );
}
