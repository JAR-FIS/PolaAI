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
    <main className="column-scroll min-w-0 flex-1 overflow-y-auto bg-[#FFFFFF] px-3.5 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7 dark:bg-[#0C0A15]">
      <div className="mx-auto max-w-4xl space-y-6">
        <WorkspaceBreadcrumb segments={breadcrumbSegments} />

        <section
          aria-label={ui.nav.supportPolaAi}
          className="rounded-2xl border border-purple-100/80 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_-10px_rgba(82,53,150,0.15)] sm:p-7 dark:border-purple-900/40 dark:bg-[#161229] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-[#F6F4FF] px-3 py-1 text-xs font-bold text-[#7C3AED] dark:border-purple-800/50 dark:bg-[#1E1933] dark:text-purple-300">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.donation.badge}</span>
          </div>

          <h1 className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {lang === 'id' ? DONATION_CONFIG.pageTitle : ui.donation.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {lang === 'id' ? DONATION_CONFIG.subtitle : ui.donation.subtitle}
          </p>

          {/* Static Bank Transfer Details Card */}
          <div className="mt-6 rounded-2xl border border-purple-100 bg-[#F6F4FF] p-4 sm:p-5 dark:border-purple-900/40 dark:bg-[#1E1933]">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#7C3AED]/15 text-[#7C3AED] dark:bg-purple-500/20 dark:text-purple-300">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] dark:text-purple-300">
                  {ui.donation.officialAccountLabel}
                </p>
                <h2 className="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                  {DONATION_CONFIG.bankName}
                </h2>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-purple-100/90 bg-white p-4 dark:border-purple-900/40 dark:bg-[#161229]">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {ui.donation.accountNumberLabel}
                </dt>
                <dd
                  data-testid="donation-account-number"
                  className="mt-1.5 font-mono text-xl font-bold tracking-wider text-slate-900 tabular-nums dark:text-white"
                >
                  {DONATION_CONFIG.accountNumber}
                </dd>
              </div>

              <div className="rounded-xl border border-purple-100/90 bg-white p-4 dark:border-purple-900/40 dark:bg-[#161229]">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {ui.donation.accountHolderLabel}
                </dt>
                <dd
                  data-testid="donation-account-holder"
                  className="mt-1.5 font-mono text-lg font-bold text-slate-900 dark:text-white"
                >
                  {DONATION_CONFIG.maskedAccountHolder}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-2 text-[11.5px] text-slate-600 sm:items-center sm:justify-center sm:text-xs dark:text-slate-300">
              <Coffee
                className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] sm:mt-0 dark:text-purple-300"
                aria-hidden="true"
              />
              <p className="leading-snug">
                {lang === 'id' ? DONATION_CONFIG.purpose : ui.donation.purpose}
              </p>
            </div>

            <div className="mt-4 border-t border-purple-200/70 pt-4 dark:border-purple-800/40">
              <button
                type="button"
                onClick={handleCopyAccountNumber}
                aria-label={`${ui.donation.copyBtn} ${DONATION_CONFIG.accountNumber}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-3 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.5)] transition-all hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 sm:text-sm dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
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
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs text-slate-600 dark:border-purple-900/30 dark:bg-[#1E1933]/60 dark:text-slate-300">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              {lang === 'id'
                ? DONATION_CONFIG.transparencyNote
                : ui.donation.transparencyNote}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
