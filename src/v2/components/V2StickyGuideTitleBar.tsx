import { useEffect, useState, type RefObject } from 'react';

export interface V2StickyGuideTitleBarProps {
  /** Active guide ID — resets visibility immediately when switching guides */
  guideId: string;
  /** Active localized guide title */
  title: string;
  /** Ref pointing to the main <h1> guide title element */
  targetTitleRef: RefObject<HTMLElement | null>;
}

/**
 * Compact Sticky Guide Title Bar (58/58 Guides)
 *
 * - Hidden while the main <h1> title is still visible in the viewport.
 * - Uses lightweight IntersectionObserver (accounting for the 64px global sticky header)
 *   to appear directly beneath the global header once the user scrolls past <h1>.
 * - Displays ONLY the active guide title (no description, video card, breadcrumb,
 *   prep notes, or pathway selector) with zero layout shift.
 */
export function V2StickyGuideTitleBar({
  guideId,
  title,
  targetTitleRef,
}: V2StickyGuideTitleBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);

    const target = targetTitleRef.current;
    if (!target || typeof window === 'undefined') return;

    const headerEl = document.querySelector<HTMLElement>(
      '[data-v2-sticky-header="true"]'
    );
    const headerHeight = Math.round(
      headerEl?.getBoundingClientRect().height || 64
    );

    if (typeof IntersectionObserver !== 'function') {
      const checkScroll = () => {
        const rect = target.getBoundingClientRect();
        setIsVisible(rect.bottom <= headerHeight);
      };
      checkScroll();
      window.addEventListener('scroll', checkScroll, { passive: true });
      return () => window.removeEventListener('scroll', checkScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPastHeader =
          !entry.isIntersecting && entry.boundingClientRect.bottom <= headerHeight + 4;
        setIsVisible(scrolledPastHeader);
      },
      {
        root: null,
        rootMargin: `-${headerHeight}px 0px 0px 0px`,
        threshold: 0,
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [guideId, targetTitleRef]);

  if (!isVisible) return null;

  return (
    <div
      data-testid="v2-sticky-guide-title"
      aria-label={title}
      className="fixed inset-x-0 top-16 z-20 border-b border-[var(--v2-border)] bg-[var(--v2-surface)]/95 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md transition-opacity duration-150 motion-reduce:transition-none"
    >
      <div className="mx-auto flex h-11 max-w-[1120px] items-center px-4 sm:px-6 lg:px-8">
        <p
          title={title}
          className="min-w-0 truncate text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-[var(--v2-text)] sm:text-[14.5px]"
        >
          {title}
        </p>
      </div>
    </div>
  );
}
