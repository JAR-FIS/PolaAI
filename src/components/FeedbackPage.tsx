import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Loader2,
  Mail,
  MessageSquareHeart,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  FEEDBACK_CONFIG,
  FEEDBACK_TYPE_OPTIONS,
  buildFeedbackMailtoUrl,
  buildFormSubmitPayload,
  classifyFormSubmitResponse,
  createEmptyFeedbackDraft,
  hasValidationErrors,
  validateFeedbackDraft,
  type FeedbackDraft,
  type FeedbackType,
  type FeedbackValidationErrors,
} from '../utils/feedbackUtils';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';

interface FeedbackPageProps {
  breadcrumbSegments: BreadcrumbSegment[];
  onOpenFaq: () => void;
}

type SubmissionState =
  | 'idle'
  | 'submitting'
  | 'accepted'
  | 'activation-pending'
  | 'failed';

const FEEDBACK_SUBMIT_TIMEOUT_MS = 20000;

export function FeedbackPage({
  breadcrumbSegments,
  onOpenFaq,
}: FeedbackPageProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  // Intentionally kept in transient React state only — NEVER persisted to localStorage.
  const [draft, setDraft] = useState<FeedbackDraft>(createEmptyFeedbackDraft);
  const [errors, setErrors] = useState<FeedbackValidationErrors>({});
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [timedOut, setTimedOut] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const trimmedMessageLength = draft.message.trim().length;
  const mailtoHref = buildFeedbackMailtoUrl(draft, lang);

  // CR-05: Warn user against accidentally closing/leaving ONLY while actively submitting.
  useEffect(() => {
    if (status !== 'submitting') return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [status]);

  // Abort any in-flight request cleanly on unmount.
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const updateField = <K extends keyof FeedbackDraft>(
    key: K,
    value: FeedbackDraft[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FeedbackValidationErrors];
        return next;
      });
    }
    if (status === 'failed' || status === 'activation-pending') {
      setStatus('idle');
      setTimedOut(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const validationErrors = validateFeedbackDraft(draft, lang);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setTimedOut(false);
    setStatus('submitting');

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let didTimeout = false;
    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, FEEDBACK_SUBMIT_TIMEOUT_MS);

    try {
      const payload = buildFormSubmitPayload(draft, lang);
      const response = await fetch(FEEDBACK_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      let responseBody: unknown = null;
      try {
        responseBody = await response.json();
      } catch {
        responseBody = null;
      }

      const outcome = classifyFormSubmitResponse(response.ok, responseBody);
      setStatus(outcome);
    } catch {
      if (didTimeout) {
        setTimedOut(true);
      }
      setStatus('failed');
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  };

  const handleResetForNewMessage = () => {
    setDraft(createEmptyFeedbackDraft());
    setErrors({});
    setStatus('idle');
  };

  return (
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Compact Hero */}
        <section
          aria-label={ui.feedback.title}
          data-testid="feedback-hero"
          className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-[#F7F4FF] via-[#FBF9FF] to-[#F1EBFF] p-5 shadow-[0_12px_34px_-12px_rgba(82,53,150,0.16)] sm:p-7 dark:border-purple-800/45 dark:bg-gradient-to-br dark:from-[#1B1433] dark:via-[#16112A] dark:to-[#1E173B]"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#7C3AED] shadow-2xs ring-1 ring-purple-200/80 dark:bg-[#141026] dark:text-purple-300 dark:ring-purple-800/60">
            <MessageSquareHeart
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>{ui.feedback.badge}</span>
          </div>
          <h1 className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {ui.feedback.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {ui.feedback.subtitle}
          </p>
        </section>

        {/* Status Banner: Accepted */}
        {status === 'accepted' && (
          <section
            role="status"
            aria-live="polite"
            data-testid="feedback-status-success"
            className="rounded-3xl border border-emerald-200 bg-emerald-50/90 p-6 shadow-[0_10px_28px_-12px_rgba(16,185,129,0.18)] sm:p-7 dark:border-emerald-500/35 dark:bg-emerald-950/30"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs dark:bg-emerald-500">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-extrabold text-emerald-950 dark:text-emerald-100">
                  {ui.feedback.successTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/90 dark:text-emerald-200">
                  {ui.feedback.successBody}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleResetForNewMessage}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-800 cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.feedback.sendAnotherBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main Feedback Form Card */}
        {status !== 'accepted' && (
          <form
            noValidate
            data-testid="feedback-form"
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-purple-200/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-12px_rgba(82,53,150,0.14)] sm:p-7 dark:border-purple-900/50 dark:bg-[#161229]"
          >
            {/* Hidden Honeypot Anti-Spam Input */}
            <input
              type="text"
              name="_honey"
              value={draft.honeypot}
              onChange={(e) => updateField('honeypot', e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {/* 1. Jenis Masukan (Required) */}
            <fieldset className="space-y-2.5">
              <legend className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <span>{ui.feedback.typeLabel}</span>
                <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-[#523596] dark:bg-purple-900/60 dark:text-purple-200">
                  {ui.feedback.requiredTag}
                </span>
              </legend>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FEEDBACK_TYPE_OPTIONS.map((option) => {
                  const isSelected = draft.type === option.id;
                  return (
                    <label
                      key={option.id}
                      data-testid={`feedback-type-${option.id}`}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                        isSelected
                          ? 'border-[#7C3AED] bg-[#F6F4FF] ring-2 ring-[#7C3AED]/20 dark:border-purple-400 dark:bg-[#231B42]'
                          : 'border-purple-100 bg-[#FAF9FF] hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#120E22] dark:hover:border-purple-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="feedback-type"
                        value={option.id}
                        checked={isSelected}
                        onChange={() =>
                          updateField('type', option.id as FeedbackType)
                        }
                        className="mt-1 h-4 w-4 accent-[#7C3AED]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-slate-900 dark:text-white">
                          {option.label[lang]}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-slate-500 dark:text-slate-400">
                          {option.description[lang]}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>

              {errors.type && (
                <p
                  role="alert"
                  data-testid="feedback-error-type"
                  className="text-xs font-semibold text-rose-600 dark:text-rose-300"
                >
                  {errors.type}
                </p>
              )}
            </fieldset>

            {/* 2 & 3. Nama & Email (Optional) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-name"
                  className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"
                >
                  <span>{ui.feedback.nameLabel}</span>
                  <span className="text-xs font-semibold text-slate-400">
                    ({ui.feedback.optionalTag})
                  </span>
                </label>
                <input
                  id="feedback-name"
                  data-testid="feedback-name-input"
                  type="text"
                  autoComplete="name"
                  value={draft.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder={ui.feedback.namePlaceholder}
                  className="w-full rounded-xl border border-purple-200/90 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 focus:outline-none dark:border-purple-800/60 dark:bg-[#120E22] dark:text-slate-100"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-email"
                  className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"
                >
                  <span>{ui.feedback.emailLabel}</span>
                  <span className="text-xs font-semibold text-slate-400">
                    ({ui.feedback.optionalTag})
                  </span>
                </label>
                <input
                  id="feedback-email"
                  data-testid="feedback-email-input"
                  type="email"
                  autoComplete="email"
                  value={draft.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder={ui.feedback.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="feedback-email-helper"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:ring-2 focus:outline-none dark:bg-[#120E22] dark:text-slate-100 ${
                    errors.email
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-purple-200/90 focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 dark:border-purple-800/60'
                  }`}
                />
                <p
                  id="feedback-email-helper"
                  className="text-xs leading-relaxed text-slate-500 dark:text-slate-400"
                >
                  {ui.feedback.emailHelper}
                </p>
                {errors.email && (
                  <p
                    role="alert"
                    data-testid="feedback-error-email"
                    className="text-xs font-semibold text-rose-600 dark:text-rose-300"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* 4. Pesan (Required, 10 - 4000 chars) */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="feedback-message"
                  className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"
                >
                  <span>{ui.feedback.messageLabel}</span>
                  <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-[#523596] dark:bg-purple-900/60 dark:text-purple-200">
                    {ui.feedback.requiredTag}
                  </span>
                </label>
                <span
                  data-testid="feedback-char-counter"
                  className={`text-xs font-semibold tabular-nums ${
                    trimmedMessageLength > FEEDBACK_CONFIG.maxMessageLength
                      ? 'text-rose-600 dark:text-rose-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {ui.feedback.charCounter(
                    trimmedMessageLength,
                    FEEDBACK_CONFIG.maxMessageLength
                  )}
                </span>
              </div>
              <textarea
                id="feedback-message"
                data-testid="feedback-message-input"
                rows={5}
                maxLength={FEEDBACK_CONFIG.maxMessageLength + 100}
                value={draft.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder={ui.feedback.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 transition-all focus:ring-2 focus:outline-none dark:bg-[#120E22] dark:text-slate-100 ${
                  errors.message
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-purple-200/90 focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 dark:border-purple-800/60'
                }`}
              />
              {errors.message && (
                <p
                  role="alert"
                  data-testid="feedback-error-message"
                  className="text-xs font-semibold text-rose-600 dark:text-rose-300"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {/* 5. Persetujuan Pengiriman (Required Checkbox) */}
            <div className="space-y-2">
              <label
                htmlFor="feedback-consent"
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                  errors.consent
                    ? 'border-rose-300 bg-rose-50/50 dark:border-rose-500/40 dark:bg-rose-950/20'
                    : 'border-purple-200/80 bg-[#FAF9FF] dark:border-purple-900/50 dark:bg-[#120E22]'
                }`}
              >
                <input
                  id="feedback-consent"
                  data-testid="feedback-consent-checkbox"
                  type="checkbox"
                  checked={draft.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#7C3AED]"
                />
                <span className="text-xs font-semibold leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200">
                  {ui.feedback.consentText}
                </span>
              </label>
              {errors.consent && (
                <p
                  role="alert"
                  data-testid="feedback-error-consent"
                  className="text-xs font-semibold text-rose-600 dark:text-rose-300"
                >
                  {errors.consent}
                </p>
              )}
            </div>

            {/* Privacy Notice Directly Before Submit */}
            <div className="flex items-start gap-2.5 rounded-2xl border border-purple-200/70 bg-[#F6F4FF] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-purple-800/50 dark:bg-[#1B1533] dark:text-slate-300">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
                aria-hidden="true"
              />
              <span>{ui.feedback.privacyNotice}</span>
            </div>

            {/* Inline Status Alert: Activation Pending (Visible Right Next to Submit) */}
            {status === 'activation-pending' && (
              <div
                role="alert"
                data-testid="feedback-status-pending"
                className="rounded-2xl border border-amber-300/90 bg-amber-50/95 p-4 shadow-xs sm:p-5 dark:border-amber-500/40 dark:bg-amber-950/30"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div>
                      <h2 className="text-sm font-extrabold text-amber-950 dark:text-amber-100">
                        {ui.feedback.pendingTitle}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-amber-900 sm:text-[13px] dark:text-amber-200">
                        {ui.feedback.pendingBody}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={mailtoHref}
                        data-testid="feedback-mailto-fallback"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{ui.feedback.openEmailAppBtn}</span>
                      </a>
                    </div>
                    <p className="text-xs leading-relaxed text-amber-900/85 dark:text-amber-200/85">
                      {ui.feedback.emailAppHint}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Inline Status Alert: Failed (Visible Right Next to Submit) */}
            {status === 'failed' && (
              <div
                role="alert"
                data-testid="feedback-status-error"
                className="rounded-2xl border border-rose-200 bg-rose-50/95 p-4 shadow-xs sm:p-5 dark:border-rose-500/35 dark:bg-rose-950/30"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-300"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div>
                      <h2 className="text-sm font-extrabold text-rose-950 dark:text-rose-100">
                        {ui.feedback.errorTitle}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-rose-900 sm:text-[13px] dark:text-rose-200">
                        {timedOut ? ui.feedback.timeoutBody : ui.feedback.errorBody}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={mailtoHref}
                        data-testid="feedback-mailto-fallback"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{ui.feedback.openEmailAppBtn}</span>
                      </a>
                    </div>
                    <p className="text-xs leading-relaxed text-rose-900/85 dark:text-rose-200/85">
                      {ui.feedback.emailAppHint}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CR-05: Explicit Loading / Waiting Notice Directly Above Submit */}
            {status === 'submitting' && (
              <div
                role="status"
                aria-live="polite"
                data-testid="feedback-loading-notice"
                className="flex items-start gap-3 rounded-2xl border border-purple-300/90 bg-[#F6F4FF] p-4 text-xs leading-relaxed text-[#4C1D95] shadow-xs sm:text-[13px] dark:border-purple-500/45 dark:bg-[#231B42] dark:text-purple-100"
              >
                <Loader2
                  className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-[#7C3AED] dark:text-purple-300"
                  aria-hidden="true"
                />
                <p className="font-bold">{ui.feedback.loadingNotice}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                data-testid="feedback-submit-btn"
                disabled={status === 'submitting'}
                aria-busy={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(124,58,237,0.55)] transition-all hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin shrink-0"
                      aria-hidden="true"
                    />
                    <span>{ui.feedback.submittingBtn}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {status === 'failed'
                        ? ui.feedback.retryBtn
                        : ui.feedback.submitBtn}
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Helpful Secondary Link to FAQ */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple-100/90 bg-[#F8F6FF] px-5 py-4 dark:border-purple-900/50 dark:bg-[#161229]">
          <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-200">
            <CircleHelp
              className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
              aria-hidden="true"
            />
            <span>{ui.feedback.faqHelperText}</span>
          </div>
          <button
            type="button"
            onClick={onOpenFaq}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] transition-colors hover:text-[#523596] cursor-pointer dark:text-purple-300 dark:hover:text-white"
          >
            <span>{ui.feedback.faqHelperLink}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </section>
      </div>
    </main>
  );
}
