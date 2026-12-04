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
      className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-[13px] leading-snug"
    >
      {segments.map((segment, index) => {
        const isLast = index === segments.length - 1;
        return (
          <div
            key={segment.id}
            className="inline-flex min-w-0 items-center gap-1.5"
          >
            {index > 0 && (
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 text-[var(--v2-text-secondary)]/55"
                aria-hidden="true"
              />
            )}

            {isLast || !segment.onClick ? (
              <span
                aria-current={isLast ? 'page' : undefined}
                className="break-words font-semibold text-[var(--v2-brand)]"
              >
                {segment.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={segment.onClick}
                className={`inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--v2-action)] ${
                  segment.isProfession
                    ? 'bg-[var(--v2-soft-accent)] font-semibold text-[var(--v2-brand)] hover:opacity-85'
                    : 'font-medium text-[var(--v2-text-secondary)] hover:bg-[var(--v2-soft-accent)] hover:text-[var(--v2-brand)]'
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
