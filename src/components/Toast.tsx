import { AlertTriangle, Check } from 'lucide-react';
import type { ToastTone } from '../types/playbook';

interface ToastProps {
  message: string | null;
  tone?: ToastTone;
}

export function Toast({ message, tone = 'default' }: ToastProps) {
  if (!message) return null;

  const isAmber = tone === 'amber';

  return (
    <div
      key={`${tone}-${message}`}
      role="status"
      aria-live="polite"
      data-tone={tone}
      className={`animate-modal-bounce fixed inset-x-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[13px] font-medium shadow-md sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-md ${
        isAmber
          ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/45 dark:bg-[#2E200B] dark:text-amber-100'
          : 'border-[#6D42C7]/40 bg-[#523596] text-white dark:border-[#9B7EF0]/35 dark:bg-[#6D42C7]'
      }`}
    >
      {isAmber ? (
        <AlertTriangle
          className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"
          aria-hidden="true"
        />
      ) : (
        <Check
          className="h-4 w-4 shrink-0 text-purple-100"
          aria-hidden="true"
        />
      )}
      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
}
