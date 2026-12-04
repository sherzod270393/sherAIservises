'use client';

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import type { LeadFormat } from '@/types';
import type { SiteDictionary } from '@/lib/i18n';

interface LeadFormProps {
  dict: SiteDictionary;
  preselected?: {
    format: LeadFormat;
    id: string;
    title: string;
  } | null;
  onClearPreselected?: () => void;
}

export function LeadForm({
  dict,
  preselected,
  onClearPreselected,
}: LeadFormProps) {
  const c = dict.contactSection;
  const f = c.form;

  const [format, setFormat] = useState<LeadFormat>('service');
  const [targetOfferingId, setTargetOfferingId] = useState('');
  const [targetOfferingTitle, setTargetOfferingTitle] = useState('');

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  useEffect(() => {
    if (!preselected) return;
    setFormat(preselected.format);
    setTargetOfferingId(preselected.id);
    setTargetOfferingTitle(preselected.title);
    setSubmittedLeadId(null);
    setErrorMsg(null);
    setFieldErrors({});
  }, [preselected]);

  const handleClearSelection = () => {
    setFormat('service');
    setTargetOfferingId('');
    setTargetOfferingTitle('');
    onClearPreselected?.();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});

    if (!consent) {
      setFieldErrors({ consent: [f.consentError] });
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format,
          targetOfferingId: targetOfferingId || undefined,
          targetOfferingTitle: targetOfferingTitle || undefined,
          name,
          contact,
          message,
          consent,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Не удалось отправить заявку');
        if (data.details) {
          setFieldErrors(data.details);
        }
        return;
      }

      setSubmittedLeadId(data.lead?.id || 'ok');
      setName('');
      setContact('');
      setMessage('');
      setConsent(false);
      setTargetOfferingId('');
      setTargetOfferingTitle('');
    } catch {
      setErrorMsg('Ошибка сети. Попробуйте отправить заявку ещё раз.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contacts" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-line bg-surface p-6 shadow-sky sm:p-10 lg:grid-cols-12">
          {/* Левая колонка: прямые контакты */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              {c.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {c.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {c.subtitle}
            </p>

            <div className="mt-8 space-y-3 border-t border-line pt-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                {c.directTitle}
              </p>

              <a
                href="tel:+998952251122"
                className="flex items-center gap-3 rounded-xl border border-line bg-canvas p-3.5 transition-colors hover:border-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <div>
                  <span className="block text-[11px] font-semibold text-ink-muted">
                    {c.phoneLabel}
                  </span>
                  <span className="font-mono text-sm font-bold text-ink">
                    +998952251122
                  </span>
                </div>
              </a>

              <a
                href="https://t.me/Shavkatovich_Entrepreneur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line bg-canvas p-3.5 transition-colors hover:border-accent"
              >
                <Send className="h-4 w-4 shrink-0 text-accent" />
                <div>
                  <span className="block text-[11px] font-semibold text-ink-muted">
                    {c.telegramLabel}
                  </span>
                  <span className="break-all font-mono text-sm font-bold text-accent">
                    @Shavkatovich_Entrepreneur
                  </span>
                </div>
              </a>

              <a
                href="mailto:mirsadikov@mail.ru"
                className="flex items-center gap-3 rounded-xl border border-line bg-canvas p-3.5 transition-colors hover:border-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <div>
                  <span className="block text-[11px] font-semibold text-ink-muted">
                    {c.emailLabel}
                  </span>
                  <span className="break-all font-mono text-sm font-bold text-ink">
                    mirsadikov@mail.ru
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Правая колонка: форма заявки */}
          <div id="lead-form" className="lg:col-span-7">
            {submittedLeadId ? (
              <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-accent/30 bg-surface-soft/70 p-6 sm:p-8">
                <CheckCircle2 className="h-8 w-8 text-accent" />
                <h3 className="mt-4 text-xl font-extrabold text-ink">
                  {f.successTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {f.successText}{' '}
                  <span className="font-mono font-bold text-ink">
                    {submittedLeadId}
                  </span>
                  ).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedLeadId(null)}
                  className="mt-6 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-accent"
                >
                  {f.anotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {targetOfferingTitle && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent-soft px-3.5 py-2.5 text-xs">
                    <span className="font-semibold text-ink">
                      <span className="text-accent">{f.selectedPrefix}</span>{' '}
                      {targetOfferingTitle}
                    </span>
                    <button
                      type="button"
                      onClick={handleClearSelection}
                      className="inline-flex shrink-0 items-center gap-1 font-bold text-accent hover:underline"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>{f.clearSelected}</span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="leadName"
                      className="block text-sm font-bold text-ink"
                    >
                      {f.nameLabel}
                    </label>
                    <input
                      id="leadName"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={f.namePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                    {fieldErrors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.name[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="leadContact"
                      className="block text-sm font-bold text-ink"
                    >
                      {f.contactLabel}
                    </label>
                    <input
                      id="leadContact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={f.contactPlaceholder}
                      aria-invalid={Boolean(fieldErrors.contact)}
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                    {fieldErrors.contact && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.contact[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="leadMessage"
                    className="block text-sm font-bold text-ink"
                  >
                    {f.taskLabel}
                  </label>
                  <textarea
                    id="leadMessage"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={f.taskPlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                  {fieldErrors.message && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.message[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="leadConsent"
                    className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                  >
                    <input
                      id="leadConsent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      aria-invalid={Boolean(fieldErrors.consent)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-accent"
                    />
                    <span>{f.consentText}</span>
                  </label>
                  {fieldErrors.consent && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.consent[0]}
                    </p>
                  )}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-sky transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? f.submittingBtn : f.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
