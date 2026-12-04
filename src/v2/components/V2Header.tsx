import { useEffect, useState } from 'react';
import { Layers, Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { AppLanguage } from '../../types/playbook';
import {
  V2_PRIMARY_NAV,
  V2_SECONDARY_NAV,
  type V2PrimaryMenuId,
} from '../navigationMap';

interface V2HeaderProps {
  activeMenu: V2PrimaryMenuId;
  lang: AppLanguage;
  isDark: boolean;
  onSelectMenu: (menuId: V2PrimaryMenuId) => void;
  onFocusSearch: () => void;
  onChangeLang: (lang: AppLanguage) => void;
  onToggleTheme: () => void;
  onOpenBaselineHash: (hash: string) => void;
}

export function V2Header({
  activeMenu,
  lang,
  isDark,
  onSelectMenu,
  onFocusSearch,
  onChangeLang,
  onToggleTheme,
  onOpenBaselineHash,
}: V2HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleMenuClick = (menuId: V2PrimaryMenuId) => {
    setMobileMenuOpen(false);
    onSelectMenu(menuId);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--v2-border)] bg-[var(--v2-surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (single line, zero subtitle/badge clutter) */}
        <button
          type="button"
          onClick={() => handleMenuClick('beranda')}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#523596] text-white">
            <Layers className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap text-[18px] font-bold tracking-[-0.02em] text-[var(--v2-text)]">
            PolaAI
          </span>
        </button>

        {/* Zone 2: 4 Primary Navigation Links (clean typography, single-line) */}
        <nav
          aria-label={lang === 'id' ? 'Navigasi utama PolaAI' : 'PolaAI main navigation'}
          className="hidden items-center gap-7 md:flex"
        >
          {V2_PRIMARY_NAV.map((item) => {
            const isActive = activeMenu === item.id;
            const label = lang === 'id' ? item.labelId : item.labelEn;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMenuClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap py-5 text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                  isActive
                    ? 'font-semibold text-[var(--v2-brand)]'
                    : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
                }`}
              >
                <span>{label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--v2-brand)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Minimal Utility Controls (Search, ID/EN, Theme, Mobile Menu) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label={lang === 'id' ? 'Cari panduan atau kebutuhan' : 'Search guides or goals'}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] px-3 text-[13px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">
              {lang === 'id' ? 'Cari' : 'Search'}
            </span>
          </button>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
            className="inline-flex h-10 items-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] p-1 text-[12px] font-semibold"
          >
            <button
              type="button"
              aria-pressed={lang === 'id'}
              onClick={() => onChangeLang('id')}
              className={`h-8 rounded-md px-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                lang === 'id'
                  ? 'bg-[var(--v2-surface)] text-[var(--v2-brand)] shadow-2xs'
                  : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`h-8 rounded-md px-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                lang === 'en'
                  ? 'bg-[var(--v2-surface)] text-[var(--v2-brand)] shadow-2xs'
                  : 'text-[var(--v2-text-secondary)] hover:text-[var(--v2-text)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark
                ? lang === 'id'
                  ? 'Ganti ke mode terang'
                  : 'Switch to light mode'
                : lang === 'id'
                  ? 'Ganti ke mode gelap'
                  : 'Switch to dark mode'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text-secondary)] transition-colors hover:border-[var(--v2-action)]/50 hover:text-[var(--v2-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)]"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'id'
                  ? 'Tutup menu navigasi'
                  : 'Close navigation menu'
                : lang === 'id'
                  ? 'Buka menu navigasi'
                  : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--v2-border)] bg-[var(--v2-bg)] text-[var(--v2-text)] transition-colors hover:border-[var(--v2-action)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          data-testid="v2-mobile-nav-drawer"
          className="border-t border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-4 md:hidden"
        >
          <nav
            aria-label={lang === 'id' ? 'Menu mobile PolaAI' : 'PolaAI mobile menu'}
            className="space-y-1"
          >
            {V2_PRIMARY_NAV.map((item) => {
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMenuClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                    isActive
                      ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)]'
                      : 'font-medium text-[var(--v2-text)] hover:bg-[var(--v2-bg)]'
                  }`}
                >
                  <span>{lang === 'id' ? item.labelId : item.labelEn}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[var(--v2-border)] pt-4">
            <p className="mb-2 px-3.5 text-[12px] font-medium text-[var(--v2-text-secondary)]">
              {lang === 'id' ? 'Halaman lainnya' : 'More pages'}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {V2_SECONDARY_NAV.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBaselineHash(sec.baselineHash);
                  }}
                  className="min-h-[44px] rounded-lg px-3.5 py-2 text-left text-[14px] font-medium text-[var(--v2-text-secondary)] transition-colors hover:bg-[var(--v2-bg)] hover:text-[var(--v2-text)]"
                >
                  {lang === 'id' ? sec.labelId : sec.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
