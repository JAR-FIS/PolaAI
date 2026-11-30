import type { AppLanguage } from '../types/playbook';

export type FeedbackType =
  | 'kritik'
  | 'saran'
  | 'laporan-masalah'
  | 'pertanyaan';

export interface FeedbackTypeOption {
  id: FeedbackType;
  label: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
}

export const FEEDBACK_CONFIG = {
  recipientEmail: 'nura.digital10@gmail.com',
  providerName: 'FormSubmit',
  endpoint: 'https://formsubmit.co/ajax/nura.digital10@gmail.com',
  minMessageLength: 10,
  maxMessageLength: 4000,
} as const;

export const FEEDBACK_TYPE_OPTIONS: FeedbackTypeOption[] = [
  {
    id: 'kritik',
    label: { id: 'Kritik', en: 'Critique' },
    description: {
      id: 'Bagian yang kurang nyaman atau membingungkan',
      en: 'Parts that feel unclear or awkward',
    },
  },
  {
    id: 'saran',
    label: { id: 'Saran', en: 'Suggestion' },
    description: {
      id: 'Ide panduan baru atau peningkatan fitur',
      en: 'Ideas for new guides or improvements',
    },
  },
  {
    id: 'laporan-masalah',
    label: { id: 'Laporan Masalah', en: 'Issue Report' },
    description: {
      id: 'Error tampilan, tombol tidak bekerja, atau link rusak',
      en: 'UI bugs, broken buttons, or dead links',
    },
  },
  {
    id: 'pertanyaan',
    label: { id: 'Pertanyaan', en: 'Question' },
    description: {
      id: 'Hal yang belum terjawab di halaman FAQ',
      en: 'Questions not yet covered in the FAQ',
    },
  },
];

export interface FeedbackDraft {
  type: FeedbackType | '';
  name: string;
  email: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

export interface FeedbackValidationErrors {
  type?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export type FormSubmitClassification =
  | 'accepted'
  | 'activation-pending'
  | 'failed';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_FEEDBACK_TYPES = new Set<string>(
  FEEDBACK_TYPE_OPTIONS.map((o) => o.id)
);

export function createEmptyFeedbackDraft(): FeedbackDraft {
  return {
    type: '',
    name: '',
    email: '',
    message: '',
    consent: false,
    honeypot: '',
  };
}

export function getFeedbackTypeLabel(
  type: FeedbackType | '',
  lang: AppLanguage
): string {
  const found = FEEDBACK_TYPE_OPTIONS.find((item) => item.id === type);
  if (!found) {
    return lang === 'en' ? 'Feedback' : 'Masukan';
  }
  return found.label[lang];
}

export function validateFeedbackDraft(
  draft: FeedbackDraft,
  lang: AppLanguage
): FeedbackValidationErrors {
  const errors: FeedbackValidationErrors = {};

  if (!draft.type || !VALID_FEEDBACK_TYPES.has(draft.type)) {
    errors.type =
      lang === 'en'
        ? 'Please choose a feedback type.'
        : 'Pilih salah satu jenis masukan terlebih dahulu.';
  }

  const trimmedEmail = draft.email.trim();
  if (trimmedEmail.length > 0 && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email =
      lang === 'en'
        ? 'Please enter a valid email address (or leave it empty).'
        : 'Format email belum valid. Periksa kembali atau kosongkan jika tidak perlu balasan.';
  }

  const trimmedMessage = draft.message.trim();
  if (trimmedMessage.length < FEEDBACK_CONFIG.minMessageLength) {
    errors.message =
      lang === 'en'
        ? `Please write at least ${FEEDBACK_CONFIG.minMessageLength} characters so we can understand your feedback.`
        : `Tulis pesan minimal ${FEEDBACK_CONFIG.minMessageLength} karakter agar kami dapat memahami masukan Anda.`;
  } else if (trimmedMessage.length > FEEDBACK_CONFIG.maxMessageLength) {
    errors.message =
      lang === 'en'
        ? `Message exceeds the ${FEEDBACK_CONFIG.maxMessageLength.toLocaleString('en-US')}-character limit.`
        : `Pesan melebihi batas maksimal ${FEEDBACK_CONFIG.maxMessageLength.toLocaleString('id-ID')} karakter.`;
  }

  if (!draft.consent) {
    errors.consent =
      lang === 'en'
        ? 'Please confirm submission consent before sending.'
        : 'Centang persetujuan pengiriman terlebih dahulu sebelum mengirim.';
  }

  return errors;
}

export function hasValidationErrors(errors: FeedbackValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildFormSubmitPayload(
  draft: FeedbackDraft,
  lang: AppLanguage
): Record<string, string> {
  const typeLabelId = getFeedbackTypeLabel(draft.type, 'id');
  const trimmedName = draft.name.trim();
  const trimmedEmail = draft.email.trim();
  const trimmedMessage = draft.message.trim();

  const payload: Record<string, string> = {
    _subject: `[PolaAI] ${typeLabelId} dari Pengguna`,
    _template: 'table',
    _captcha: 'false',
    _honey: draft.honeypot,
    jenis_masukan: typeLabelId,
    pesan: trimmedMessage,
    bahasa_tampilan: lang.toUpperCase(),
    sumber: 'PolaAI Web App (Static)',
  };

  if (trimmedName) {
    payload.nama = trimmedName;
  }

  if (trimmedEmail) {
    payload.email = trimmedEmail;
    payload._replyto = trimmedEmail;
  }

  return payload;
}

/**
 * Strictly classifies FormSubmit AJAX responses so the UI NEVER claims
 * verified delivery on activation-pending responses or HTTP errors.
 */
export function classifyFormSubmitResponse(
  httpOk: boolean,
  body: unknown
): FormSubmitClassification {
  const record =
    body && typeof body === 'object' && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;

  const rawMessage =
    typeof record?.message === 'string' ? record.message : '';
  const isActivationNotice = /activat/i.test(rawMessage);

  if (isActivationNotice) {
    return 'activation-pending';
  }

  if (!httpOk || !record) {
    return 'failed';
  }

  const isSuccessFlag =
    record.success === true ||
    (typeof record.success === 'string' &&
      record.success.trim().toLowerCase() === 'true');

  return isSuccessFlag ? 'accepted' : 'failed';
}

export function buildFeedbackMailtoUrl(
  draft: FeedbackDraft,
  lang: AppLanguage
): string {
  const typeLabel = getFeedbackTypeLabel(draft.type, lang);
  const subject = `[PolaAI] ${typeLabel}`;
  const lines: string[] = [];

  if (lang === 'en') {
    lines.push(`Feedback Type: ${typeLabel}`);
    if (draft.name.trim()) lines.push(`Name: ${draft.name.trim()}`);
    if (draft.email.trim()) lines.push(`Reply Email: ${draft.email.trim()}`);
    lines.push('');
    lines.push('Message:');
    lines.push(draft.message.trim() || '(Write your message here)');
  } else {
    lines.push(`Jenis Masukan: ${typeLabel}`);
    if (draft.name.trim()) lines.push(`Nama: ${draft.name.trim()}`);
    if (draft.email.trim()) lines.push(`Email Balasan: ${draft.email.trim()}`);
    lines.push('');
    lines.push('Pesan:');
    lines.push(draft.message.trim() || '(Tulis pesan Anda di sini)');
  }

  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(lines.join('\n'));
  return `mailto:${FEEDBACK_CONFIG.recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}
