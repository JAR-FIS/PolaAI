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

  // Warn user against accidentally closing/leaving ONLY while actively submitting.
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
    <main
      data-testid="v2-feedback-page"
      className="mx-auto w-full max-w-[820px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Clean v2 Header */}
        <header
          aria-label={ui.feedback.title}
          data-testid="feedback-hero"
          className="space-y-2.5"
        >
          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)]">
            <MessageSquareHeart
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{ui.feedback.badge}</span>
          </p>
          <h1 className="text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {ui.feedback.title}
          </h1>
          <p className="max-w-[660px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
            {ui.feedback.subtitle}
          </p>
        </header>

        {/* Status Banner: Accepted */}
        {status === 'accepted' && (
          <section
            role="status"
            aria-live="polite"
            data-testid="feedback-status-success"
            className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-6 sm:p-7 dark:border-emerald-500/35 dark:bg-emerald-950/30"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white dark:bg-emerald-500">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[16px] font-bold text-emerald-950 dark:text-emerald-100">
                  {ui.feedback.successTitle}
                </h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-emerald-900/90 dark:text-emerald-200">
                  {ui.feedback.successBody}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleResetForNewMessage}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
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
            className="space-y-6 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5 sm:p-7"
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
            <fieldset className="space-y-3">
              <legend className="flex items-center gap-2 text-[14px] font-semibold text-[var(--v2-text)]">
                <span>{ui.feedback.typeLabel}</span>
                <span className="text-[12px] font-medium text-[var(--v2-brand)]">
                  ({ui.feedback.requiredTag})
                </span>
              </legend>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FEEDBACK_TYPE_OPTIONS.map((option) => {
                  const isSelected = draft.type === option.id;
                  return (
                    <label
                      key={option.id}
                      data-testid={`feedback-type-${option.id}`}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                        isSelected
                          ? 'border-[var(--v2-action)] bg-[var(--v2-soft-accent)]'
                          : 'border-[var(--v2-border)] bg-[var(--v2-bg)] hover:border-[var(--v2-action)]/45'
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
                        className="mt-1 h-4 w-4 accent-[#6D42C7]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] font-semibold text-[var(--v2-text)]">
                          {option.label[lang]}
                        </span>
                        <span className="mt-0.5 block text-[12px] leading-snug text-[var(--v2-text-secondary)]">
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
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.type}</span>
                </p>
              )}
            </fieldset>

            {/* 2 & 3. Nama & Email (Optional) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-name"
                  className="flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-text)]"
                >
                  <span>{ui.feedback.nameLabel}</span>
                  <span className="text-[12px] font-normal text-[var(--v2-text-secondary)]">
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
                  className="w-full rounded-xl border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3.5 py-2.5 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/75 transition-colors focus:border-[var(--v2-action)] focus:bg-[var(--v2-surface)] focus:ring-2 focus:ring-[#6D42C7]/15 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-email"
                  className="flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-text)]"
                >
                  <span>{ui.feedback.emailLabel}</span>
                  <span className="text-[12px] font-normal text-[var(--v2-text-secondary)]">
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
                  className={`w-full rounded-xl border bg-[var(--v2-bg)] px-3.5 py-2.5 text-[14px] text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/75 transition-colors focus:bg-[var(--v2-surface)] focus:ring-2 focus:outline-none ${
                    errors.email
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-[var(--v2-border)] focus:border-[var(--v2-action)] focus:ring-[#6D42C7]/15'
                  }`}
                />
                <p
                  id="feedback-email-helper"
                  className="text-[12px] leading-relaxed text-[var(--v2-text-secondary)]"
                >
                  {ui.feedback.emailHelper}
                </p>
                {errors.email && (
                  <p
                    role="alert"
                    data-testid="feedback-error-email"
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-rose-700 dark:text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* 4. Pesan (Required, 10 - 4000 chars) */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="feedback-message"
                  className="flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-text)]"
                >
                  <span>{ui.feedback.messageLabel}</span>
                  <span className="text-[12px] font-medium text-[var(--v2-brand)]">
                    ({ui.feedback.requiredTag})
                  </span>
                </label>
                <span
                  data-testid="feedback-char-counter"
                  className={`text-[12px] font-medium tabular-nums ${
                    trimmedMessageLength > FEEDBACK_CONFIG.maxMessageLength
                      ? 'text-rose-700 dark:text-rose-300'
                      : 'text-[var(--v2-text-secondary)]'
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
                className={`w-full rounded-xl border bg-[var(--v2-bg)] px-3.5 py-3 text-[14px] leading-relaxed text-[var(--v2-text)] placeholder:text-[var(--v2-text-secondary)]/75 transition-colors focus:bg-[var(--v2-surface)] focus:ring-2 focus:outline-none ${
                  errors.message
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-[var(--v2-border)] focus:border-[var(--v2-action)] focus:ring-[#6D42C7]/15'
                }`}
              />
              {errors.message && (
                <p
                  role="alert"
                  data-testid="feedback-error-message"
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* 5. Persetujuan Pengiriman (Required Checkbox) */}
            <div className="space-y-2">
              <label
                htmlFor="feedback-consent"
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  errors.consent
                    ? 'border-rose-300 bg-rose-50/50 dark:border-rose-500/40 dark:bg-rose-950/20'
                    : 'border-[var(--v2-border)] bg-[var(--v2-bg)]'
                }`}
              >
                <input
                  id="feedback-consent"
                  data-testid="feedback-consent-checkbox"
                  type="checkbox"
                  checked={draft.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#6D42C7]"
                />
                <span className="text-[13px] font-medium leading-relaxed text-[var(--v2-text)]">
                  {ui.feedback.consentText}
                </span>
              </label>
              {errors.consent && (
                <p
                  role="alert"
                  data-testid="feedback-error-consent"
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.consent}</span>
                </p>
              )}
            </div>

            {/* Privacy Notice Directly Before Submit */}
            <div className="flex items-start gap-2.5 rounded-xl bg-[var(--v2-soft-accent)] p-3.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
                aria-hidden="true"
              />
              <span>{ui.feedback.privacyNotice}</span>
            </div>

            {/* Inline Status Alert: Activation Pending */}
            {status === 'activation-pending' && (
              <div
                role="alert"
                data-testid="feedback-status-pending"
                className="rounded-xl border border-amber-300/90 bg-amber-50/95 p-4 sm:p-5 dark:border-amber-500/40 dark:bg-amber-950/30"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div>
                      <h2 className="text-[14px] font-bold text-amber-950 dark:text-amber-100">
                        {ui.feedback.pendingTitle}
                      </h2>
                      <p className="mt-1 text-[13px] leading-relaxed text-amber-900 dark:text-amber-200">
                        {ui.feedback.pendingBody}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={mailtoHref}
                        data-testid="feedback-mailto-fallback"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{ui.feedback.openEmailAppBtn}</span>
                      </a>
                    </div>
                    <p className="text-[12px] leading-relaxed text-amber-900/85 dark:text-amber-200/85">
                      {ui.feedback.emailAppHint}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Inline Status Alert: Failed */}
            {status === 'failed' && (
              <div
                role="alert"
                data-testid="feedback-status-error"
                className="rounded-xl border border-rose-200 bg-rose-50/95 p-4 sm:p-5 dark:border-rose-500/35 dark:bg-rose-950/30"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-300"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div>
                      <h2 className="text-[14px] font-bold text-rose-950 dark:text-rose-100">
                        {ui.feedback.errorTitle}
                      </h2>
                      <p className="mt-1 text-[13px] leading-relaxed text-rose-900 dark:text-rose-200">
                        {timedOut ? ui.feedback.timeoutBody : ui.feedback.errorBody}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={mailtoHref}
                        data-testid="feedback-mailto-fallback"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--v2-action)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)]"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{ui.feedback.openEmailAppBtn}</span>
                      </a>
                    </div>
                    <p className="text-[12px] leading-relaxed text-rose-900/85 dark:text-rose-200/85">
                      {ui.feedback.emailAppHint}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Explicit Loading / Waiting Notice Directly Above Submit */}
            {status === 'submitting' && (
              <div
                role="status"
                aria-live="polite"
                data-testid="feedback-loading-notice"
                className="flex items-start gap-3 rounded-xl border border-[var(--v2-action)]/40 bg-[var(--v2-soft-accent)] p-4 text-[13px] leading-relaxed text-[var(--v2-text)]"
              >
                <Loader2
                  className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-[var(--v2-brand)]"
                  aria-hidden="true"
                />
                <p className="font-semibold">{ui.feedback.loadingNotice}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                data-testid="feedback-submit-btn"
                disabled={status === 'submitting'}
                aria-busy={status === 'submitting'}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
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
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-5 py-4">
          <div className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--v2-text)] sm:text-[14px]">
            <CircleHelp
              className="h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <span>{ui.feedback.faqHelperText}</span>
          </div>
          <button
            type="button"
            onClick={onOpenFaq}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)] transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <span>{ui.feedback.faqHelperLink}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </section>
      </div>
    </main>
  );
}
