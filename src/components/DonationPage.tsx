import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Check,
  Coffee,
  Copy,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import { DONATION_CONFIG } from '../data/staticPages';
import {
  WorkspaceBreadcrumb,
  type BreadcrumbSegment,
} from './WorkspaceBreadcrumb';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

interface DonationPageProps {
  breadcrumbSegments: BreadcrumbSegment[];
  onNotify: (message: string) => void;
}

export function DonationPage({
  breadcrumbSegments,
  onNotify,
}: DonationPageProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyAccountNumber = async () => {
    const account = DONATION_CONFIG.accountNumber;
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(account);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const temp = document.createElement('textarea');
        temp.value = account;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        success = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      onNotify(ui.donation.copiedToast(DONATION_CONFIG.bankName));
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } else {
      onNotify(ui.donation.manualToast(account));
    }
  };

  return (
    <main
      data-testid="v2-donation-page"
      className="mx-auto w-full max-w-[820px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        {/* Page Header */}
        <header className="space-y-3">
          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--v2-brand)]">
            <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{ui.donation.badge}</span>
          </p>

          <h1 className="text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[32px]">
            {lang === 'id' ? DONATION_CONFIG.pageTitle : ui.donation.title}
          </h1>

          <p className="max-w-[660px] text-[15px] leading-[1.65] text-[var(--v2-text-secondary)] sm:text-[16px]">
            {lang === 'id' ? DONATION_CONFIG.subtitle : ui.donation.subtitle}
          </p>
        </header>

        {/* Static Bank Transfer Details Card */}
        <section
          aria-label={ui.nav.supportPolaAi}
          className="rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-6 sm:p-7"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--v2-soft-accent)] text-[var(--v2-brand)]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-[var(--v2-brand)]">
                {ui.donation.officialAccountLabel}
              </p>
              <h2 className="mt-0.5 text-[18px] font-bold text-[var(--v2-text)]">
                {DONATION_CONFIG.bankName}
              </h2>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--v2-border)] pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-[12px] font-semibold text-[var(--v2-text-secondary)]">
                {ui.donation.accountNumberLabel}
              </dt>
              <dd
                data-testid="donation-account-number"
                className="mt-1 font-mono text-[22px] font-bold tracking-wider text-[var(--v2-text)] tabular-nums"
              >
                {DONATION_CONFIG.accountNumber}
              </dd>
            </div>

            <div>
              <dt className="text-[12px] font-semibold text-[var(--v2-text-secondary)]">
                {ui.donation.accountHolderLabel}
              </dt>
              <dd
                data-testid="donation-account-holder"
                className="mt-1 font-mono text-[19px] font-bold text-[var(--v2-text)]"
              >
                {DONATION_CONFIG.maskedAccountHolder}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[var(--v2-soft-accent)] px-4 py-3 text-[13px] leading-relaxed text-[var(--v2-text)]">
            <Coffee
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
              aria-hidden="true"
            />
            <p>
              {lang === 'id' ? DONATION_CONFIG.purpose : ui.donation.purpose}
            </p>
          </div>

          <div className="mt-5">
            <button
              type="button"
              data-testid="donation-copy-btn"
              onClick={handleCopyAccountNumber}
              aria-label={`${ui.donation.copyBtn} ${DONATION_CONFIG.accountNumber}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--v2-action)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--v2-action-hover)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] focus-visible:ring-offset-2 sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ui.donation.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ui.donation.copyBtn}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Transparency Notice */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3.5 text-[13px] leading-relaxed text-[var(--v2-text-secondary)]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-brand)]"
            aria-hidden="true"
          />
          <p>
            {lang === 'id'
              ? DONATION_CONFIG.transparencyNote
              : ui.donation.transparencyNote}
          </p>
        </div>
      </div>
    </main>
  );
}
