import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import type { AppLanguage } from '../../types/playbook';
import {
  V2_RADIUS_SCALE_PX,
  V2_SPACING_SCALE_PX,
  V2_TOKEN_SWATCHES,
  V2_TYPOGRAPHY,
} from '../designTokens';
import {
  V2_EXISTING_ROUTE_MAP,
  V2_PHASE_RISKS,
  V2_PUSTAKA_FOUR_PILLARS,
  getBaselineCatalogSnapshot,
} from '../navigationMap';

interface V2ArchitectureSheetProps {
  lang: AppLanguage;
  onOpenBaselineHash: (hash: string) => void;
}

export function V2ArchitectureSheet({
  lang,
  onOpenBaselineHash,
}: V2ArchitectureSheetProps) {
  const catalog = useMemo(() => getBaselineCatalogSnapshot(), []);

  return (
    <main className="mx-auto max-w-[1040px] space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <section className="max-w-[740px]">
        <p className="text-[13px] font-semibold text-[var(--v2-brand)]">
          {lang === 'id'
            ? 'PolaAI v2.0 · Fondasi Desain & Arsitektur'
            : 'PolaAI v2.0 · Design Foundation & Architecture'}
        </p>
        <h1 className="mt-2 text-balance text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--v2-text)] sm:text-[36px]">
          {lang === 'id'
            ? 'Peta navigasi, sistem desain, dan risiko migrasi.'
            : 'Navigation map, design system, and migration risks.'}
        </h1>
        <p className="mt-3 text-[16px] leading-[1.65] text-[var(--v2-text-secondary)]">
          {lang === 'id'
            ? `Seluruh ${catalog.totalGuides} panduan aktif (${catalog.guidesWithSamples} dengan contoh output, ${catalog.guidesWithoutSamples} tanpa contoh output) dan seluruh URL hash v1.5.8 dipetakan ke 4 menu utama tanpa memutus deep link existing.`
            : `All ${catalog.totalGuides} active guides (${catalog.guidesWithSamples} with sample output, ${catalog.guidesWithoutSamples} without) and every v1.5.8 hash URL map into 4 primary menus without breaking existing deep links.`}
        </p>
      </section>

      {/* 1. Design Tokens Specimen */}
      <section
        aria-labelledby="v2-tokens-heading"
        className="space-y-6 border-t border-[var(--v2-border)] pt-10"
      >
        <div>
          <h2
            id="v2-tokens-heading"
            className="text-[22px] font-bold text-[var(--v2-text)]"
          >
            {lang === 'id' ? '1. Design Tokens v2.0' : '1. Design Tokens v2.0'}
          </h2>
          <p className="mt-1 text-[15px] text-[var(--v2-text-secondary)]">
            {lang === 'id'
              ? 'Identitas ungu PolaAI dipertahankan sebagai aksen terukur di atas kanvas netral yang tenang.'
              : 'PolaAI royal purple is preserved as a measured accent on a calm neutral canvas.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {V2_TOKEN_SWATCHES.map((swatch) => {
            const swatchBgClass: Record<string, string> = {
              brand: 'bg-[#523596] dark:bg-[#9B7EF0]',
              primaryAction: 'bg-[#6D42C7] dark:bg-[#7D55D6]',
              softAccent: 'bg-[#F3EFFB] dark:bg-[#231D3A]',
              surface: 'bg-[#FFFFFF] dark:bg-[#161523]',
              background: 'bg-[#F8F9FC] dark:bg-[#0F0E17]',
              textPrimary: 'bg-[#182230] dark:bg-[#F3F5F8]',
              textSecondary: 'bg-[#526071] dark:bg-[#A4AEBD]',
              border: 'bg-[#E4E7EC] dark:bg-[#29273D]',
            };
            return (
              <div
                key={swatch.id}
                className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4"
              >
                <div
                  className={`h-12 w-full rounded-lg border border-[var(--v2-border)] ${swatchBgClass[swatch.id] ?? 'bg-[#523596]'}`}
                  aria-hidden="true"
                />
                <p className="mt-3 text-[14px] font-semibold text-[var(--v2-text)]">
                  {swatch.label}
                </p>
                <p className="mt-0.5 font-mono text-[12px] text-[var(--v2-text-secondary)] tabular-nums">
                  Light {swatch.lightHex} · Dark {swatch.darkHex}
                </p>
                <p className="mt-1.5 text-[13px] leading-snug text-[var(--v2-text-secondary)]">
                  {swatch.role}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
            <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'id' ? 'Tipografi' : 'Typography'}
            </h3>
            <p className="mt-2 text-[14px] text-[var(--v2-text-secondary)]">
              UI & Body ({V2_TYPOGRAPHY.bodySizePx}px):{' '}
              <span className="font-semibold text-[var(--v2-text)]">
                Plus Jakarta Sans
              </span>{' '}
              · Heading {V2_TYPOGRAPHY.headingMinPx}–{V2_TYPOGRAPHY.headingMaxPx}
              px
            </p>
            <p className="mt-1 font-mono text-[13px] text-[var(--v2-text-secondary)]">
              Prompt & Teknis: JetBrains Mono
            </p>
          </div>

          <div className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5">
            <h3 className="text-[15px] font-semibold text-[var(--v2-text)]">
              {lang === 'id' ? 'Skala Spasi & Radius' : 'Spacing & Radius Scale'}
            </h3>
            <p className="mt-2 font-mono text-[13px] text-[var(--v2-text-secondary)] tabular-nums">
              Spacing: {V2_SPACING_SCALE_PX.join(' · ')} px
            </p>
            <p className="mt-1 font-mono text-[13px] text-[var(--v2-text-secondary)] tabular-nums">
              Radius: {V2_RADIUS_SCALE_PX.sm}px · {V2_RADIUS_SCALE_PX.md}px ·{' '}
              {V2_RADIUS_SCALE_PX.lg}px
            </p>
          </div>
        </div>
      </section>

      {/* 2. Existing Route Mapping Table */}
      <section
        aria-labelledby="v2-routes-heading"
        className="space-y-5 border-t border-[var(--v2-border)] pt-10"
      >
        <div>
          <h2
            id="v2-routes-heading"
            className="text-[22px] font-bold text-[var(--v2-text)]"
          >
            {lang === 'id'
              ? '2. Pemetaan Route & Navigasi Existing (v1.5.8 → v2.0)'
              : '2. Existing Route & Navigation Map (v1.5.8 → v2.0)'}
          </h2>
          <p className="mt-1 text-[15px] text-[var(--v2-text-secondary)]">
            {lang === 'id'
              ? 'Tidak ada URL existing yang dihapus. Navigasi diringkas menjadi 4 menu utama + Footer.'
              : 'Zero existing URLs removed. Navigation consolidates into 4 main menus + Footer.'}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--v2-border)] bg-[var(--v2-surface)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--v2-border)] bg-[var(--v2-bg)] text-[12px] font-semibold text-[var(--v2-text-secondary)]">
                <th className="px-4 py-3">Route Existing (v1.5.8)</th>
                <th className="px-4 py-3">Menu v2.0</th>
                <th className="px-4 py-3">Penempatan Baru</th>
                <th className="px-4 py-3">Kompatibilitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--v2-border)]">
              {V2_EXISTING_ROUTE_MAP.map((row) => (
                <tr key={row.v158Pattern} className="align-top">
                  <td className="px-4 py-3.5 font-mono text-[12.5px] text-[var(--v2-text)]">
                    {row.v158Pattern}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[var(--v2-brand)] whitespace-nowrap">
                    {row.v2Menu}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--v2-text-secondary)]">
                    <p className="text-[var(--v2-text)]">{row.v2Placement}</p>
                    <p className="mt-1 text-[12.5px]">{row.notes}</p>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-[13px] font-medium text-[var(--v2-text)]">
                    {row.urlCompatibility}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pustaka Praktis 4-way separation preview */}
        <div className="pt-2">
          <h3 className="text-[17px] font-semibold text-[var(--v2-text)]">
            {lang === 'id'
              ? 'Pemisahan Pustaka Praktis di bawah menu "Belajar AI"'
              : 'Pustaka Praktis 4-way separation under "Learn AI"'}
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {V2_PUSTAKA_FOUR_PILLARS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-4"
              >
                <p className="text-[15px] font-semibold text-[var(--v2-text)]">
                  {lang === 'id' ? item.titleId : item.titleEn}
                </p>
                <p className="mt-1 text-[14px] text-[var(--v2-text-secondary)]">
                  {lang === 'id' ? item.descId : item.descEn}
                </p>
                <p className="mt-2 font-mono text-[12px] text-[var(--v2-brand)]">
                  {item.existingSource}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Risks & Dependencies */}
      <section
        aria-labelledby="v2-risks-heading"
        className="space-y-5 border-t border-[var(--v2-border)] pt-10"
      >
        <div>
          <h2
            id="v2-risks-heading"
            className="text-[22px] font-bold text-[var(--v2-text)]"
          >
            {lang === 'id'
              ? '3. Risiko & Dependency Redesign Berikutnya'
              : '3. Next-Phase Redesign Risks & Dependencies'}
          </h2>
          <p className="mt-1 text-[15px] text-[var(--v2-text-secondary)]">
            {lang === 'id'
              ? `Termasuk ${catalog.guidesOverTenPrompts.length} panduan dengan lebih dari 10 prompt (${catalog.guidesOverTenPrompts.map((g) => `${g.promptCount}`).join(', ')} prompt) serta aturan TTS Development Freeze.`
              : `Includes ${catalog.guidesOverTenPrompts.length} guides with over 10 prompts (${catalog.guidesOverTenPrompts.map((g) => `${g.promptCount}`).join(', ')} prompts) and TTS Development Freeze.`}
          </p>
        </div>

        <div className="space-y-3">
          {V2_PHASE_RISKS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[var(--v2-border)] bg-[var(--v2-surface)] p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[16px] font-semibold text-[var(--v2-text)]">
                  <span className="font-mono text-[13px] text-[var(--v2-brand)]">
                    {item.id}
                  </span>{' '}
                  · {item.area}
                </h3>
                <span className="text-[13px] font-semibold text-[var(--v2-text-secondary)]">
                  Prioritas: {item.severity}
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                <strong className="font-semibold text-[var(--v2-text)]">
                  Risiko:{' '}
                </strong>
                {item.risk}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
                <strong className="font-semibold text-[var(--v2-text)]">
                  Mitigasi:{' '}
                </strong>
                {item.mitigation}
              </p>
              <p className="mt-1.5 text-[13px] text-[var(--v2-text-secondary)]">
                <strong className="font-semibold text-[var(--v2-text)]">
                  Dependency:{' '}
                </strong>
                {item.dependency}
              </p>
            </article>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => onOpenBaselineHash('#/')}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--v2-brand)] hover:opacity-80"
          >
            <span>
              {lang === 'id'
                ? 'Kembali ke PolaAI v1.5.8 (Baseline)'
                : 'Return to PolaAI v1.5.8 (Baseline)'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
