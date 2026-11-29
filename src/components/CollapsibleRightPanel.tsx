import type { ReactNode } from 'react';
import { PanelRightClose, PanelRightOpen } from 'lucide-react';

export interface RightRailItem {
  id: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

interface CollapsibleRightPanelProps {
  ariaLabel: string;
  panelTitle: string;
  collapsedLabel?: string;
  headerIcon?: ReactNode;
  collapsed: boolean;
  onToggleCollapse: () => void;
  railItems: RightRailItem[];
  railFooter?: ReactNode;
  children: ReactNode;
}

export function CollapsibleRightPanel({
  ariaLabel,
  panelTitle,
  collapsedLabel = 'SOROTAN',
  headerIcon,
  collapsed,
  onToggleCollapse,
  railItems,
  railFooter,
  children,
}: CollapsibleRightPanelProps) {
  return (
    <aside
      data-testid="desktop-right-panel"
      data-collapsed={collapsed ? 'true' : 'false'}
      aria-label={ariaLabel}
      className={`hidden h-full shrink-0 flex-col border-l border-purple-100/80 bg-[#F6F4FF] transition-all duration-300 ease-in-out lg:flex dark:border-purple-900/35 dark:bg-[#161229] ${
        collapsed ? 'w-[68px]' : 'w-[320px] xl:w-[380px]'
      }`}
    >
      {collapsed ? (
        /* Collapsed Mini-Rail State (68px) */
        <div className="flex h-full flex-col items-center py-3.5">
          {/* Expand Trigger */}
          <div className="group relative">
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Perluas panel kanan"
              aria-label="Perluas panel kanan"
              aria-expanded={false}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200/80 bg-[#FFFFFF] text-[#523596] shadow-xs transition-all hover:border-[#7C3AED] hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-500 dark:hover:bg-[#261E45]"
            >
              <PanelRightOpen className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
            <span
              role="tooltip"
              className="pointer-events-none absolute right-full top-1/2 z-40 mr-2.5 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 lg:block dark:bg-[#2A224A]"
            >
              Perluas panel kanan
            </span>
          </div>

          {/* Clear Vertical Micro-Label */}
          <div
            data-testid="right-rail-label"
            className="mt-3 select-none [writing-mode:vertical-rl] rotate-180 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#523596]/70 dark:text-purple-300/75"
          >
            {collapsedLabel}
          </div>

          <div
            aria-hidden="true"
            className="my-3 w-7 border-t border-purple-200/80 dark:border-purple-800/50"
          />

          {/* Contextual Mini-Rail Shortcuts */}
          <div className="flex flex-1 flex-col items-center gap-2.5">
            {railItems.map((item) => (
              <div key={item.id} className="group relative">
                <button
                  type="button"
                  onClick={() => {
                    if (item.onClick) {
                      item.onClick();
                    } else {
                      onToggleCollapse();
                    }
                  }}
                  title={item.label}
                  aria-label={item.label}
                  aria-pressed={item.active}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                    item.active
                      ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                      : 'border-purple-100/90 bg-[#FFFFFF] text-[#523596] hover:border-purple-300 hover:bg-purple-50 dark:border-purple-900/50 dark:bg-[#1E1933] dark:text-purple-200 dark:hover:border-purple-600 dark:hover:bg-[#261E45]'
                  }`}
                >
                  {item.icon}
                </button>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute right-full top-1/2 z-40 mr-2.5 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 lg:block dark:bg-[#2A224A]"
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {railFooter && (
            <div className="mt-auto flex flex-col items-center pt-3">
              {railFooter}
            </div>
          )}
        </div>
      ) : (
        /* Expanded Right Inspector State (320px lg / 380px xl) */
        <>
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-purple-100/80 px-5 py-3 dark:border-purple-900/40">
            <div className="flex min-w-0 items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#523596]/80 dark:text-purple-300/85">
              {headerIcon}
              <span className="truncate">{panelTitle}</span>
            </div>
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Ciutkan panel kanan"
              aria-label="Ciutkan panel kanan"
              aria-expanded={true}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#523596]/75 transition-colors hover:bg-purple-100/80 hover:text-[#523596] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:text-purple-300/80 dark:hover:bg-[#261E45] dark:hover:text-white"
            >
              <PanelRightClose className="h-[17px] w-[17px]" aria-hidden="true" />
            </button>
          </div>

          <div className="column-scroll flex-1 overflow-y-auto p-5 xl:p-6">
            {children}
          </div>
        </>
      )}
    </aside>
  );
}
