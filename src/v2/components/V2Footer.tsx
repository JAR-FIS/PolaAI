import { Layers } from 'lucide-react';
import type { AppLanguage } from '../../types/playbook';
import {
  V2_PRIMARY_NAV,
  V2_SECONDARY_NAV,
  type V2PrimaryMenuId,
} from '../navigationMap';

interface V2FooterProps {
  lang: AppLanguage;
  onSelectMenu: (menuId: V2PrimaryMenuId) => void;
  onOpenBaselineHash: (hash: string) => void;
  isPreviewMode?: boolean;
}

export function V2Footer({
  lang,
  onSelectMenu,
  onOpenBaselineHash,
  isPreviewMode = false,
}: V2FooterProps) {
  return (
    <footer
      data-testid="v2-app-footer"
      className="border-t border-[var(--v2-border)] bg-[var(--v2-surface)]"
    >
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#523596] text-white">
                <Layers className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="text-[17px] font-bold tracking-[-0.02em] text-[var(--v2-text)]">
                PolaAI
              </span>
            </div>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[var(--v2-text-secondary)]">
              {lang === 'id'
                ? 'Panduan praktis untuk merancang, memahami, menjalankan, dan memeriksa pola kerja AI. Gratis digunakan tanpa login.'
                : 'A practical guide to plan, understand, run, and verify AI workflows. Free to use with no login required.'}
            </p>
          </div>

          {/* Primary Menu Links */}
          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold text-[var(--v2-text)]">
              {lang === 'id' ? 'Menu Utama' : 'Main Menu'}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {V2_PRIMARY_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectMenu(item.id)}
                    className="text-[14px] text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    {lang === 'id' ? item.labelId : item.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Secondary Links: Produk Digital, FAQ, Kritik & Saran, Donasi */}
          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold text-[var(--v2-text)]">
              {lang === 'id' ? 'Informasi & Dukungan' : 'Resources & Support'}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {V2_SECONDARY_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onOpenBaselineHash(item.baselineHash)}
                    className="text-[14px] text-[var(--v2-text-secondary)] transition-colors hover:text-[var(--v2-brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
                  >
                    {lang === 'id' ? item.labelId : item.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--v2-border)] pt-6 text-[13px] text-[var(--v2-text-secondary)] sm:flex-row sm:items-center">
          <p>
            © 2026 PolaAI ·{' '}
            {isPreviewMode
              ? lang === 'id'
                ? 'Pratinjau Desain v2.0'
                : 'Design Preview v2.0'
              : lang === 'id'
                ? 'v2.0 · 100% Gratis & Statis'
                : 'v2.0 · 100% Free & Static'}
          </p>
          <p className="text-[12px] text-[var(--v2-text-secondary)]">
            {lang === 'id'
              ? 'PolaAI membantu menyiapkan instruksi. Proses AI dijalankan di aplikasi eksternal pilihanmu.'
              : 'PolaAI helps prepare instructions. AI execution runs in your chosen external AI app.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
