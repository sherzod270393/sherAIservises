'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  RefreshCw,
  Plus,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type { CaseCategory, CaseStudy, LeadStatus, LeadSubmission } from '@/types';

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'Новая',
  in_progress: 'В работе',
  completed: 'Завершена',
  archived: 'Архив',
};

const FORMAT_LABELS: Record<LeadSubmission['format'], string> = {
  service: 'Услуга',
  product: 'Продукт / Курс',
  partnership: 'Сотрудничество',
};

export function AdminDashboard() {
  const [token, setToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'leads' | 'cases'>('leads');

  // Поля формы добавления кейса
  const [caseTitle, setCaseTitle] = useState('');
  const [caseSlug, setCaseSlug] = useState('');
  const [caseCategory, setCaseCategory] = useState<CaseCategory>('ai-agents');
  const [caseTask, setCaseTask] = useState('');
  const [caseSolution, setCaseSolution] = useState('');
  const [casePromptApproach, setCasePromptApproach] = useState('');
  const [caseTools, setCaseTools] = useState('OpenAI GPT-4o, n8n');
  const [caseResult, setCaseResult] = useState('');
  const [caseNotice, setCaseNotice] = useState<string | null>(null);

  const fetchAdminData = async (bearerToken: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const [leadsRes, casesRes] = await Promise.all([
        fetch('/api/leads', {
          headers: { Authorization: `Bearer ${bearerToken}` },
        }),
        fetch('/api/cases?all=true', {
          headers: { Authorization: `Bearer ${bearerToken}` },
        }),
      ]);

      if (leadsRes.status === 401) {
        setAuthError('Неверный токен доступа. Проверьте ADMIN_API_TOKEN в .env.local');
        setIsAuthenticated(false);
        return;
      }

      if (!leadsRes.ok || !casesRes.ok) {
        setAuthError('Ошибка загрузки данных с сервера');
        return;
      }

      const leadsData = (await leadsRes.json()) as { leads: LeadSubmission[] };
      const casesData = (await casesRes.json()) as { cases: CaseStudy[] };

      setLeads(leadsData.leads);
      setCases(casesData.cases);
      setIsAuthenticated(true);
    } catch {
      setAuthError('Сетевая ошибка при подключении к API');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setAuthError('Введите ADMIN_API_TOKEN');
      return;
    }
    await fetchAdminData(token.trim());
  };

  const handleStatusChange = async (leadId: string, status: LeadStatus) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.trim()}`,
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status } : l))
        );
      }
    } catch {
      // Игнорируем временный сбой
    }
  };

  const handleCreateCase = async (e: React.FormEvent) => {
    e.preventDefault();
    setCaseNotice(null);

    const categoryMeta: Record<
      CaseCategory,
      { label: string; defaultTag: CaseStudy['tags'][number] }
    > = {
      'ai-agents': { label: 'ИИ-агенты', defaultTag: 'AI Agents' },
      'telegram-bots': { label: 'Telegram-боты', defaultTag: 'Telegram Bots' },
      automation: { label: 'Автоматизация', defaultTag: 'Automation' },
      'ad-media': { label: 'Рекламное медиа', defaultTag: 'Ad Media' },
      'web-brand': { label: 'Бренд и сайты', defaultTag: 'Personal Brand' },
    };

    try {
      const res = await fetch('/api/cases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.trim()}`,
        },
        body: JSON.stringify({
          slug: caseSlug,
          title: caseTitle,
          category: caseCategory,
          categoryLabel: categoryMeta[caseCategory].label,
          tags: [categoryMeta[caseCategory].defaultTag, 'Prompt Engineering'],
          task: caseTask,
          solution: caseSolution,
          promptApproach: casePromptApproach,
          tools: caseTools
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          result: caseResult,
          metrics: [],
          published: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setCaseNotice(`Ошибка: ${data.error || 'проверьте поля'}`);
        return;
      }

      setCases((prev) => [data.case, ...prev]);
      setCaseTitle('');
      setCaseSlug('');
      setCaseTask('');
      setCaseSolution('');
      setCasePromptApproach('');
      setCaseResult('');
      setCaseNotice('Кейс успешно добавлен и опубликован на сайте.');
    } catch {
      setCaseNotice('Ошибка сети при сохранении кейса.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas px-4">
        <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              Admin Access
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-ink-secondary hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>На сайт</span>
            </Link>
          </div>

          <h1 className="mt-3 text-xl font-semibold text-ink">
            Панель управления Mirsadikov Sherzod
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Введите <code className="font-mono text-xs">ADMIN_API_TOKEN</code> для
            просмотра заявок и управления кейсами.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="adminToken"
                className="block text-sm font-medium text-ink"
              >
                Токен доступа
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-ink-muted" />
                <input
                  id="adminToken"
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-lg border border-line bg-canvas py-2.5 pl-9 pr-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            {authError && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-ink py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent disabled:opacity-60"
            >
              {loading ? 'Проверка...' : 'Войти'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-accent">
              MS / ADMIN
            </span>
            <h1 className="text-sm font-bold text-ink">
              Управление заявками и кейсами
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fetchAdminData(token.trim())}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Обновить</span>
            </button>
            <Link
              href="/"
              className="rounded-lg bg-ink px-3.5 py-1.5 text-xs font-medium text-surface hover:bg-accent"
            >
              На сайт
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-sky-200 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('leads')}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
              activeTab === 'leads'
                ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-sky'
                : 'border border-sky-200 bg-white text-ink hover:border-sky-400 hover:text-accent'
            }`}
          >
            Входящие заявки ({leads.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cases')}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
              activeTab === 'cases'
                ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-sky'
                : 'border border-sky-200 bg-white text-ink hover:border-sky-400 hover:text-accent'
            }`}
          >
            Кейсы ({cases.length})
          </button>
        </div>

        {activeTab === 'leads' && (
          <div className="mt-6 space-y-4">
            {leads.length === 0 ? (
              <div className="rounded-xl border border-dashed border-line bg-surface p-10 text-center text-sm text-ink-secondary">
                Входящих заявок пока нет.
              </div>
            ) : (
              leads.map((lead) => (
                <div
                  key={lead.id}
                  className="rounded-xl border border-line bg-surface p-5 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-accent-soft px-2 py-0.5 font-mono text-xs font-medium text-accent">
                        {FORMAT_LABELS[lead.format]}
                      </span>
                      {lead.targetOfferingTitle && (
                        <span className="rounded border border-line px-2 py-0.5 text-xs text-ink-secondary">
                          {lead.targetOfferingTitle}
                        </span>
                      )}
                      <span className="font-mono text-xs text-ink-muted">
                        {new Date(lead.createdAt).toLocaleString('ru-RU')}
                      </span>
                    </div>

                    <select
                      value={lead.status}
                      onChange={(e) =>
                        handleStatusChange(lead.id, e.target.value as LeadStatus)
                      }
                      aria-label="Статус заявки"
                      className="rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink focus:border-accent focus:outline-none"
                    >
                      {Object.entries(STATUS_LABELS).map(([val, label]) => (
                        <option key={val} value={val}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
                    <div>
                      <span className="text-ink-muted">Имя:</span>{' '}
                      <strong className="font-medium text-ink">{lead.name}</strong>
                    </div>
                    <div>
                      <span className="text-ink-muted">Контакт:</span>{' '}
                      <strong className="font-mono text-xs text-ink">
                        {lead.contact}
                      </strong>
                    </div>
                    {lead.company && (
                      <div>
                        <span className="text-ink-muted">Проект:</span>{' '}
                        <span className="text-ink">{lead.company}</span>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 rounded-lg border border-line bg-canvas p-3 text-sm text-ink-secondary">
                    {lead.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <form
                onSubmit={handleCreateCase}
                className="space-y-4 rounded-xl border border-line bg-surface p-6"
              >
                <div className="flex items-center gap-2">
                  <Plus className="h-4 w-4 text-accent" />
                  <h2 className="text-base font-semibold text-ink">
                    Добавить новый кейс
                  </h2>
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink">
                    Название кейса *
                  </label>
                  <input
                    type="text"
                    required
                    value={caseTitle}
                    onChange={(e) => setCaseTitle(e.target.value)}
                    placeholder="ИИ-бот поддержки для SaaS"
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-ink">
                      Slug (латиница) *
                    </label>
                    <input
                      type="text"
                      required
                      value={caseSlug}
                      onChange={(e) => setCaseSlug(e.target.value)}
                      placeholder="ai-support-saas"
                      className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-xs focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-ink">
                      Направление
                    </label>
                    <select
                      value={caseCategory}
                      onChange={(e) =>
                        setCaseCategory(e.target.value as CaseCategory)
                      }
                      className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
                    >
                      <option value="ai-agents">ИИ-агенты</option>
                      <option value="telegram-bots">Telegram-боты</option>
                      <option value="automation">Автоматизация</option>
                      <option value="ad-media">Рекламное медиа</option>
                      <option value="web-brand">Бренд и сайты</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink">
                    Задача *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={caseTask}
                    onChange={(e) => setCaseTask(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink">
                    Решение *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={caseSolution}
                    onChange={(e) => setCaseSolution(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink">
                    Промпт-подход *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={casePromptApproach}
                    onChange={(e) => setCasePromptApproach(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink">
                    Инструменты (через запятую)
                  </label>
                  <input
                    type="text"
                    value={caseTools}
                    onChange={(e) => setCaseTools(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-xs focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink">
                    Результат *
                  </label>
                  <input
                    type="text"
                    required
                    value={caseResult}
                    onChange={(e) => setCaseResult(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                {caseNotice && (
                  <div className="flex items-center gap-2 rounded-lg border border-line bg-canvas p-2.5 text-xs text-ink">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    <span>{caseNotice}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-ink py-2.5 text-sm font-medium text-surface hover:bg-accent"
                >
                  Опубликовать кейс
                </button>
              </form>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {cases.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-line bg-surface p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent">
                      {item.categoryLabel}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      /{item.slug}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {item.result || item.task}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
