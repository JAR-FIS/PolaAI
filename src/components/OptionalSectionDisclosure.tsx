import type { ReactNode } from 'react';
import { ChevronDown, ChevronUp, type LucideIcon } from 'lucide-react';
import type {
  AppLanguage,
  PromptVariableDefinition,
} from '../types/playbook';

/**
 * Pure helper that builds concise, honest helper copy for the optional
 * Design Preferences disclosure based strictly on the fields actually present
 * on the active prompt (never mentions font or CTA on photo-editing prompts).
 */
export function buildDesignPreferencesHelperText(
  designPreferenceDefs: PromptVariableDefinition[],
  lang: AppLanguage
): string {
  const keys = new Set(
    designPreferenceDefs
      .map((def) => def.designPreferenceKey)
      .filter((k): k is NonNullable<typeof k> => Boolean(k))
  );

  const hasFont = keys.has('font');
  const hasCta = keys.has('cta');

  if (hasFont) {
    return lang === 'en'
      ? 'Customize style, colors, fonts, and overall design look.'
      : 'Sesuaikan gaya, warna, font, dan tampilan desain.';
  }

  if (hasCta) {
    return lang === 'en'
      ? 'Customize visual style, colors, mood, and call-to-action.'
      : 'Sesuaikan gaya visual, warna, nuansa, dan ajakan tindakan.';
  }

  return lang === 'en'
    ? 'Customize visual style, colors, and mood for your image.'
    : 'Sesuaikan gaya visual, warna, dan nuansa gambar.';
}

export interface OptionalSectionDisclosureProps {
  testId: string;
  toggleTestId: string;
  icon: LucideIcon;
  title: string;
  optionalTag: string;
  helperText: string;
  statusBadge?: string | null;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

/**
 * Shared highlighted disclosure pattern for optional form sections:
 * - "Informasi Tambahan (Opsional)"
 * - "Preferensi desain (opsional)"
 *
 * Uses soft purple semantic tint + subtle purple border so optional sections
 * are unmistakably clear and discoverable while never looking mandatory or
 * using warning/error/success colors. Expanded interior uses neutral surface
 * for crisp field readability in Light and Dark mode.
 */
export function OptionalSectionDisclosure({
  testId,
  toggleTestId,
  icon: Icon,
  title,
  optionalTag,
  helperText,
  statusBadge,
  open,
  onToggle,
  children,
}: OptionalSectionDisclosureProps) {
  return (
    <div
      data-testid={testId}
      data-disclosure-variant="highlighted-optional"
      data-open={open ? 'true' : 'false'}
      className="overflow-hidden rounded-2xl border border-[#7C3AED]/25 bg-[#F6F4FF] transition-colors dark:border-purple-400/25 dark:bg-[#1C1633]"
    >
      <button
        type="button"
        data-testid={toggleTestId}
        aria-expanded={open}
        onClick={onToggle}
        className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#EFEAFF]/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--v2-action)] dark:hover:bg-[#231C3F]"
      >
        <span className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--v2-brand)] shadow-2xs ring-1 ring-[#7C3AED]/20 dark:bg-[#282047] dark:text-purple-300 dark:ring-purple-400/25">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 space-y-0.5">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-bold leading-snug text-[var(--v2-text)]">
                {title}
              </span>
              <span className="rounded-md border border-[#7C3AED]/25 bg-white/90 px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--v2-brand)] dark:border-purple-400/30 dark:bg-[#261E44] dark:text-purple-200">
                {optionalTag}
              </span>
              {statusBadge && (
                <span className="rounded-md bg-[var(--v2-brand)]/12 px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--v2-brand)] tabular-nums dark:bg-purple-400/20 dark:text-purple-200">
                  {statusBadge}
                </span>
              )}
            </span>
            <span className="block text-[12px] font-normal leading-relaxed text-[var(--v2-text-secondary)]">
              {helperText}
            </span>
          </span>
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/80 text-[var(--v2-brand)] ring-1 ring-[#7C3AED]/15 dark:bg-[#261E44] dark:text-purple-300 dark:ring-purple-400/20">
          {open ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {open && (
        <div className="border-t border-[#7C3AED]/15 bg-[var(--v2-surface)] p-4 dark:border-purple-400/20">
          {children}
        </div>
      )}
    </div>
  );
}
