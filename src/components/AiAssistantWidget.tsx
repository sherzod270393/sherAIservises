'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, Send, X } from 'lucide-react';
import type { AssistantAction, AssistantReply } from '@/lib/assistant';
import type { Locale } from '@/types';
import type { SiteDictionary } from '@/lib/i18n';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  action?: AssistantAction;
}

interface AiAssistantWidgetProps {
  locale: Locale;
  dict: SiteDictionary;
  onSelectOffering: (offering: {
    format: 'service' | 'product';
    id: string;
    title: string;
  }) => void;
}

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1em]">
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={partIdx} className="font-bold text-ink">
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

export function AiAssistantWidget({
  locale,
  dict,
  onSelectOffering,
}: AiAssistantWidgetProps) {
  const a = dict.assistant;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', content: a.welcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0]?.id === 'welcome') {
        return [{ id: 'welcome', role: 'assistant', content: a.welcome }];
      }
      return prev;
    });
  }, [a.welcome]);

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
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
          locale,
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
        res.ok && data.reply ? data.reply : data.error || a.networkError;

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
          content: a.networkError,
          action: {
            type: 'scroll',
            href: '#contacts',
            label: `${dict.nav.contacts} →`,
          },
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action: AssistantAction) => {
    if (action.type === 'external' && action.href) {
      window.open(action.href, '_blank', 'noopener,noreferrer');
      return;
    }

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
      if (el) el.scrollIntoView({ behavior: 'smooth' });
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
          aria-label={a.headerTitle}
          className="flex h-[480px] max-h-[calc(100vh-2rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sky-lg"
        >
          <div className="flex items-center justify-between border-b border-line bg-accent px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">
                  {a.headerTitle}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span>{a.headerSub}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="Закрыть чат"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-canvas p-4">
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
                      ? 'rounded-br-sm bg-accent font-medium text-white'
                      : 'rounded-bl-sm border border-line bg-surface text-ink-secondary'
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
                    className="mt-1.5 inline-flex items-center gap-1 rounded-lg border border-accent/30 bg-surface px-3 py-1.5 text-xs font-bold text-accent transition-colors hover:bg-accent-soft"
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
                  {a.typing}
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {a.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-surface p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={a.placeholder}
              maxLength={1000}
              className="flex-1 rounded-xl border border-line bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Отправить"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={a.buttonLabel}
          className="group flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent px-5 py-3 text-sm font-bold text-white shadow-sky-lg transition-transform hover:-translate-y-0.5 hover:bg-accent-hover"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <Bot className="h-4 w-4" />
          <span>{a.buttonLabel}</span>
        </button>
      )}
    </div>
  );
}
