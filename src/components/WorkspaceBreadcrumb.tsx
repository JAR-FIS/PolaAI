import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbSegment {
  id: string;
  label: string;
  onClick?: () => void;
  isHome?: boolean;
  isProfession?: boolean;
}

interface WorkspaceBreadcrumbProps {
  segments: BreadcrumbSegment[];
}

export function WorkspaceBreadcrumb({ segments }: WorkspaceBreadcrumbProps) {
  if (segments.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      data-testid="workspace-breadcrumb"
      className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-xs leading-snug sm:text-[13px]"
    >
      {segments.map((segment, index) => {
        const isLast = index === segments.length - 1;
        return (
          <div key={segment.id} className="inline-flex min-w-0 items-center gap-1.5">
            {index > 0 && (
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-600"
                aria-hidden="true"
              />
            )}

            {isLast || !segment.onClick ? (
              <span
                aria-current={isLast ? 'page' : undefined}
                className="break-words font-bold text-[#523596] dark:text-purple-200"
              >
                {segment.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={segment.onClick}
                className={`inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  segment.isProfession
                    ? 'bg-purple-50 font-semibold text-[#7C3AED] hover:bg-purple-100 hover:text-[#523596] dark:bg-purple-950/60 dark:text-purple-300 dark:hover:bg-purple-900/60'
                    : 'font-semibold text-slate-500 hover:bg-[#F6F4FF] hover:text-[#523596] dark:text-slate-400 dark:hover:bg-[#1E1933] dark:hover:text-purple-200'
                }`}
              >
                {segment.isHome && (
                  <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{segment.label}</span>
              </button>
            )}
          </div>
        );
      })}
    </nav>
  );
}
