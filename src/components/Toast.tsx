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
      className={`animate-modal-bounce fixed inset-x-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-md ${
        isAmber
          ? 'border-amber-300/80 bg-amber-50 text-amber-950 shadow-[0_14px_34px_-8px_rgba(217,119,6,0.32)] dark:border-amber-500/40 dark:bg-[#2E200B] dark:text-amber-100'
          : 'border-purple-400/30 bg-[#523596] text-white shadow-[0_14px_34px_-8px_rgba(82,53,150,0.55)] dark:bg-[#7C3AED]'
      }`}
    >
      {isAmber ? (
        <AlertTriangle
          className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300"
          aria-hidden="true"
        />
      ) : (
        <Check
          className="h-4 w-4 shrink-0 text-purple-200 dark:text-white"
          aria-hidden="true"
        />
      )}
      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
}
