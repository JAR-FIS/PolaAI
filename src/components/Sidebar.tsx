import { useEffect, useState } from 'react';
import {
  ChevronRight,
  Code2,
  FolderOpen,
  GraduationCap,
  Heart,
  Home,
  Layers,
  Megaphone,
  PanelLeftClose,
  PanelLeftOpen,
  Presentation,
  Sparkles,
  X,
} from 'lucide-react';
import { PILLARS, PLAYBOOK_CATEGORIES } from '../data/playbooks';
import type { CategoryId, PlaybookPillarId } from '../types/playbook';

const PLAYBOOK_PILLARS = PILLARS.filter(
  (p): p is { id: PlaybookPillarId; title: string; description?: string } =>
    p.id !== 'quick-utilities'
);

function PillarIcon({
  pillarId,
  className = 'h-[18px] w-[18px] shrink-0',
}: {
  pillarId: PlaybookPillarId;
  className?: string;
}) {
  switch (pillarId) {
    case 'visual-video-audio':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'marketing-konten':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'presentasi-deck':
      return <Presentation className={className} aria-hidden="true" />;
    case 'dev-uiux':
      return <Code2 className={className} aria-hidden="true" />;
    case 'work-finance-edu':
      return <GraduationCap className={className} aria-hidden="true" />;
  }
}

interface SidebarProps {
  isHomeActive: boolean;
  isDigitalProductsActive: boolean;
  isDonationActive: boolean;
  activeSubCategoryId: CategoryId | null;
  activePillarId: PlaybookPillarId | null;
  onSelectHome: () => void;
  onSelectSubCategory: (subCategoryId: CategoryId) => void;
  onSelectDigitalProducts: () => void;
  onSelectDonation: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  isHomeActive,
  isDigitalProductsActive,
  isDonationActive,
  activeSubCategoryId,
  activePillarId,
  onSelectHome,
  onSelectSubCategory,
  onSelectDigitalProducts,
  onSelectDonation,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [openPillarId, setOpenPillarId] = useState<PlaybookPillarId | null>(
    () => {
      if (activeSubCategoryId) {
        return (
          PLAYBOOK_CATEGORIES.find((c) => c.id === activeSubCategoryId)
            ?.pillarId ?? 'visual-video-audio'
        );
      }
      return activePillarId ?? 'visual-video-audio';
    }
  );

  // Sync open accordion with active sub-category or category overview
  useEffect(() => {
    if (activeSubCategoryId) {
      const matched = PLAYBOOK_CATEGORIES.find(
        (c) => c.id === activeSubCategoryId
      );
      if (matched) {
        setOpenPillarId(matched.pillarId);
      }
      return;
    }
    if (activePillarId) {
      setOpenPillarId(activePillarId);
    }
  }, [activeSubCategoryId, activePillarId]);

  // Allow Escape key to dismiss mobile drawer cleanly
  useEffect(() => {
    if (!mobileOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileOpen, onCloseMobile]);

  const handleTogglePillar = (
    pillarId: PlaybookPillarId,
    isMiniRail: boolean
  ) => {
    if (isMiniRail) {
      onToggleCollapse();
      setOpenPillarId(pillarId);
      return;
    }
    setOpenPillarId((prev) => (prev === pillarId ? null : pillarId));
  };

  const handleHomeClick = () => {
    onSelectHome();
    onCloseMobile();
  };

  const handleSubCategoryClick = (subCategoryId: CategoryId) => {
    onSelectSubCategory(subCategoryId);
    onCloseMobile();
  };

  const handleDigitalProductsClick = () => {
    onSelectDigitalProducts();
    onCloseMobile();
  };

  const handleDonationClick = () => {
    onSelectDonation();
    onCloseMobile();
  };

  const renderSidebarBody = (isMiniRail: boolean, isMobileDrawer: boolean) => (
    <div className="flex h-full flex-col bg-[#523596] text-white dark:bg-[#130E24]">
      {/* Brand Header (matches h-16 TopBar) */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-white/10 transition-all duration-300 ${
          isMiniRail ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        {isMiniRail ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            title="Perluas sidebar"
            aria-label="Perluas sidebar"
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20 transition-all hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <Layers className="h-5 w-5 transition-opacity group-hover:opacity-0" aria-hidden="true" />
            <PanelLeftOpen
              className="absolute h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100"
              aria-hidden="true"
            />
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handleHomeClick}
              className="flex min-w-0 items-center gap-2.5 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white shadow-inner ring-1 ring-white/20">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-base font-extrabold tracking-tight text-white">
                  PolaAI
                </div>
                <div className="truncate text-[11px] font-medium text-purple-200/80">
                  AI Workflow Playbook
                </div>
              </div>
            </button>

            {isMobileDrawer ? (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Tutup menu navigasi"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-purple-100 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Ciutkan sidebar"
                aria-label="Ciutkan sidebar"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-purple-200/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <PanelLeftClose className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
          </>
        )}
      </div>

      {/* Scrollable Navigation (Ultra-thin translucent white scrollbar) */}
      <nav
        aria-label="Navigasi Playbook AI"
        className={`sidebar-scroll flex-1 overflow-y-auto py-4 ${
          isMiniRail ? 'px-2.5' : 'px-3.5'
        }`}
      >
        {/* Top Pinned Item: Beranda */}
        <div className="mb-4">
          <button
            type="button"
            onClick={handleHomeClick}
            title={isMiniRail ? 'Beranda' : undefined}
            aria-label="Beranda"
            aria-current={isHomeActive ? 'page' : undefined}
            data-active={isHomeActive ? 'true' : 'false'}
            className={`relative flex w-full items-center rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              isMiniRail
                ? 'h-11 justify-center px-0'
                : 'gap-3 px-3.5 py-2.5 text-left text-[14px] font-bold whitespace-nowrap'
            } ${
              isHomeActive
                ? 'bg-white/15 text-white shadow-sm ring-1 ring-white/20'
                : 'text-purple-100/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isHomeActive && !isMiniRail && (
              <span
                aria-hidden="true"
                className="absolute -left-3.5 top-2 bottom-2 w-[3.5px] rounded-r-full bg-white"
              />
            )}
            <Home className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            {!isMiniRail && <span>Beranda</span>}
          </button>
        </div>

        <div
          className={`mb-4 border-t border-white/10 ${isMiniRail ? 'mx-1.5' : 'mx-1'}`}
          aria-hidden="true"
        />

        {/* Uppercase Section Label (Expanded only) */}
        {!isMiniRail && (
          <div className="mb-2.5 px-2.5 text-[11px] font-bold uppercase tracking-wider text-purple-200/70">
            Kategori Playbook AI
          </div>
        )}

        {/* 5 Playbook Pillars — Card-Style Strict Single-Open Accordion */}
        <div className={isMiniRail ? 'space-y-2' : 'space-y-1.5'}>
          {PLAYBOOK_PILLARS.map((pillar) => {
            const subCategories = PLAYBOOK_CATEGORIES.filter(
              (c) => c.pillarId === pillar.id
            );
            const hasActiveChild =
              activeSubCategoryId !== null &&
              subCategories.some((c) => c.id === activeSubCategoryId);
            const isActivePillarOverview =
              activeSubCategoryId === null && activePillarId === pillar.id;
            const isExpanded = !isMiniRail && openPillarId === pillar.id;

            if (isMiniRail) {
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleTogglePillar(pillar.id, true)}
                  title={pillar.title}
                  aria-label={`Buka pilar ${pillar.title}`}
                  data-active={hasActiveChild || isActivePillarOverview ? 'true' : 'false'}
                  className={`flex h-11 w-full items-center justify-center rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    hasActiveChild || isActivePillarOverview
                      ? 'bg-[#8B5CF6]/90 text-white shadow-sm ring-1 ring-white/25'
                      : 'text-purple-100/85 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <PillarIcon pillarId={pillar.id} />
                </button>
              );
            }

            return (
              <section
                key={pillar.id}
                aria-label={pillar.title}
                className={`rounded-2xl border transition-all duration-300 ${
                  isExpanded
                    ? 'border-white/15 bg-white/10 p-1.5 shadow-[0_8px_24px_-12px_rgba(12,8,28,0.4)]'
                    : 'border-transparent bg-transparent p-0'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleTogglePillar(pillar.id, false)}
                  aria-expanded={isExpanded}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    isActivePillarOverview
                      ? 'bg-[#8B5CF6]/80 text-white shadow-xs'
                      : isExpanded || hasActiveChild
                        ? 'bg-white/10 text-white'
                        : 'text-purple-100/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <PillarIcon
                      pillarId={pillar.id}
                      className="h-[17px] w-[17px] shrink-0 text-purple-100"
                    />
                    <span className="whitespace-nowrap">{pillar.title}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 text-purple-200/80 transition-transform duration-300 ${
                      isExpanded ? 'rotate-90 text-white' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Smooth Height & Opacity Accordion Panel */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="mt-1.5 space-y-1 px-1 pb-1">
                      {subCategories.map((subCategory) => {
                        const isActive = activeSubCategoryId === subCategory.id;
                        return (
                          <li key={subCategory.id}>
                            <button
                              type="button"
                              onClick={() => handleSubCategoryClick(subCategory.id)}
                              aria-current={isActive ? 'page' : undefined}
                              data-active={isActive ? 'true' : 'false'}
                              className={`flex w-full items-start gap-2 rounded-xl border px-3 py-2 text-left text-[13px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                                isActive
                                  ? 'border-white/25 bg-[#8B5CF6]/90 font-bold text-white shadow-sm'
                                  : 'border-transparent font-medium text-purple-100/85 hover:bg-white/10 hover:text-white'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 shrink-0 text-sm leading-none ${
                                  isActive ? 'text-white' : 'text-purple-200/75'
                                }`}
                              >
                                •
                              </span>
                              <span className="min-w-0 flex-1 leading-snug">
                                <span className="block">{subCategory.title}</span>
                                {subCategory.comingSoon && (
                                  <span className="mt-1 inline-block rounded-full bg-white/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-purple-100">
                                    Segera Hadir
                                  </span>
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
        {/* Divider + Static Owner Resources (Produk Digital & Dukung PolaAI) */}
        <div
          className={`my-4 border-t border-white/10 ${isMiniRail ? 'mx-1.5' : 'mx-1'}`}
          aria-hidden="true"
        />

        {!isMiniRail && (
          <div className="mb-2 px-2.5 text-[11px] font-bold uppercase tracking-wider text-purple-200/70">
            Sumber &amp; Dukungan
          </div>
        )}

        <div className={isMiniRail ? 'space-y-2' : 'space-y-1'}>
          <button
            type="button"
            onClick={handleDigitalProductsClick}
            title={isMiniRail ? 'Produk Digital' : undefined}
            aria-label="Produk Digital"
            aria-current={isDigitalProductsActive ? 'page' : undefined}
            data-active={isDigitalProductsActive ? 'true' : 'false'}
            className={`relative flex w-full items-center rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              isMiniRail
                ? 'h-11 justify-center px-0'
                : 'gap-2.5 px-3 py-2.5 text-left text-[13.5px] font-bold whitespace-nowrap'
            } ${
              isDigitalProductsActive
                ? 'bg-white/15 text-white shadow-sm ring-1 ring-white/20'
                : 'text-purple-100/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isDigitalProductsActive && !isMiniRail && (
              <span
                aria-hidden="true"
                className="absolute -left-3.5 top-2 bottom-2 w-[3.5px] rounded-r-full bg-white"
              />
            )}
            <FolderOpen className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
            {!isMiniRail && (
              <>
                <span>Produk Digital</span>
                <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-purple-100">
                  Gratis
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDonationClick}
            title={isMiniRail ? 'Dukung PolaAI' : undefined}
            aria-label="Dukung PolaAI"
            aria-current={isDonationActive ? 'page' : undefined}
            data-active={isDonationActive ? 'true' : 'false'}
            className={`relative flex w-full items-center rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              isMiniRail
                ? 'h-11 justify-center px-0'
                : 'gap-2.5 px-3 py-2.5 text-left text-[13.5px] font-bold whitespace-nowrap'
            } ${
              isDonationActive
                ? 'bg-white/15 text-white shadow-sm ring-1 ring-white/20'
                : 'text-purple-100/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            {isDonationActive && !isMiniRail && (
              <span
                aria-hidden="true"
                className="absolute -left-3.5 top-2 bottom-2 w-[3.5px] rounded-r-full bg-white"
              />
            )}
            <Heart className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
            {!isMiniRail && <span>Dukung PolaAI</span>}
          </button>
        </div>
      </nav>

      {/* Minimal Text-Only Sidebar Footer */}
      <footer
        aria-label="Informasi versi PolaAI"
        className={`shrink-0 border-t border-white/10 ${
          isMiniRail ? 'px-2 py-3.5' : 'px-4 pt-3.5 pb-4'
        }`}
      >
        {isMiniRail ? (
          <p
            title="PolaAI v1.2 · 100% Statis"
            className="text-center text-[10px] font-medium text-white/50"
          >
            v1.2
          </p>
        ) : (
          <div className="space-y-0.5 text-center">
            <p className="text-[11px] font-medium text-white/60">
              PolaAI v1.2 · 100% Statis
            </p>
            <p className="text-[10px] font-medium text-white/40">
              © 2026 PolaAI
            </p>
          </div>
        )}
      </footer>
    </div>
  );

  return (
    <>
      {/* Collapsible Desktop Royal Purple Sidebar (276px Expanded / 76px Mini-Rail) */}
      <aside
        data-testid="desktop-sidebar"
        data-collapsed={collapsed ? 'true' : 'false'}
        className={`hidden h-full shrink-0 transition-all duration-300 ease-in-out lg:block dark:border-r dark:border-purple-950/60 ${
          collapsed ? 'w-[76px]' : 'w-[276px]'
        }`}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer (Always Expanded) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi PolaAI"
        >
          <button
            type="button"
            aria-label="Tutup latar menu"
            onClick={onCloseMobile}
            className="animate-backdrop-fade fixed inset-0 bg-slate-950/55 backdrop-blur-[1px]"
          />
          <aside className="animate-modal-bounce origin-left relative z-10 h-full w-[280px] max-w-[85vw] shadow-2xl">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
