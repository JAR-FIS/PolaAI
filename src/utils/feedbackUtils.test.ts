import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEEDBACK_CONFIG,
  buildFeedbackMailtoUrl,
  buildFormSubmitPayload,
  classifyFormSubmitResponse,
  createEmptyFeedbackDraft,
  hasValidationErrors,
  validateFeedbackDraft,
} from './feedbackUtils';

test('FEEDBACK_CONFIG targets approved recipient email via static FormSubmit endpoint', () => {
  assert.equal(FEEDBACK_CONFIG.recipientEmail, 'nura.digital10@gmail.com');
  assert.equal(
    FEEDBACK_CONFIG.endpoint,
    'https://formsubmit.co/ajax/nura.digital10@gmail.com'
  );
  assert.equal(FEEDBACK_CONFIG.minMessageLength, 10);
  assert.equal(FEEDBACK_CONFIG.maxMessageLength, 4000);
});

test('validateFeedbackDraft enforces required type, message bounds, optional email format, and consent gate', () => {
  const empty = createEmptyFeedbackDraft();
  const emptyErrors = validateFeedbackDraft(empty, 'id');
  assert.ok(emptyErrors.type);
  assert.ok(emptyErrors.message);
  assert.ok(emptyErrors.consent);
  assert.equal(emptyErrors.email, undefined);
  assert.equal(hasValidationErrors(emptyErrors), true);

  // Invalid email format rejected when non-empty
  const badEmailErrors = validateFeedbackDraft(
    {
      ...empty,
      type: 'saran',
      email: 'not-an-email',
      message: 'Masukan uji coba yang cukup panjang untuk validasi.',
      consent: true,
    },
    'id'
  );
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.type, undefined);
  assert.equal(badEmailErrors.message, undefined);
  assert.equal(badEmailErrors.consent, undefined);

  // Too-short message rejected
  const shortMsgErrors = validateFeedbackDraft(
    {
      ...empty,
      type: 'kritik',
      message: 'Pendek',
      consent: true,
    },
    'id'
  );
  assert.ok(shortMsgErrors.message);

  // Too-long message rejected
  const longMsgErrors = validateFeedbackDraft(
    {
      ...empty,
      type: 'kritik',
      message: 'a'.repeat(4001),
      consent: true,
    },
    'en'
  );
  assert.ok(longMsgErrors.message);

  // Valid submission without optional name & email passes cleanly
  const validMinimal = validateFeedbackDraft(
    {
      ...empty,
      type: 'pertanyaan',
      message: 'Bagaimana cara menyalin prompt di halaman panduan?',
      consent: true,
    },
    'id'
  );
  assert.equal(hasValidationErrors(validMinimal), false);

  // Valid submission with optional name & valid email passes cleanly
  const validFull = validateFeedbackDraft(
    {
      ...empty,
      type: 'laporan-masalah',
      name: 'Budi',
      email: 'budi@example.com',
      message: 'Saya menemukan tombol yang kurang terlihat di mode gelap.',
      consent: true,
    },
    'id'
  );
  assert.equal(hasValidationErrors(validFull), false);
});

test('buildFormSubmitPayload includes honeypot, structured fields, and omits empty optional fields', () => {
  const minimal = buildFormSubmitPayload(
    {
      type: 'saran',
      name: '   ',
      email: '',
      message: 'Tambahkan contoh panduan untuk presentasi.',
      consent: true,
      honeypot: '',
    },
    'id'
  );
  assert.equal(minimal._honey, '');
  assert.equal(minimal._template, 'table');
  assert.equal(minimal.jenis_masukan, 'Saran');
  assert.equal(minimal.nama, undefined);
  assert.equal(minimal.email, undefined);

  const withReply = buildFormSubmitPayload(
    {
      type: 'kritik',
      name: 'Rina',
      email: 'rina@example.com',
      message: 'Bagian istilah teknis masih bisa disederhanakan.',
      consent: true,
      honeypot: '',
    },
    'en'
  );
  assert.equal(withReply.nama, 'Rina');
  assert.equal(withReply.email, 'rina@example.com');
  assert.equal(withReply._replyto, 'rina@example.com');
  assert.equal(withReply.bahasa_tampilan, 'EN');
});

test('classifyFormSubmitResponse strictly separates accepted, activation-pending, and failed', () => {
  // Only true + HTTP OK + non-activation message is accepted
  assert.equal(
    classifyFormSubmitResponse(true, {
      success: 'true',
      message: 'The form was submitted successfully.',
    }),
    'accepted'
  );
  assert.equal(
    classifyFormSubmitResponse(true, { success: true }),
    'accepted'
  );

  // Activation-pending messages MUST NEVER be treated as accepted
  assert.equal(
    classifyFormSubmitResponse(true, {
      success: 'false',
      message: 'This form needs Activation. We have sent you an email.',
    }),
    'activation-pending'
  );
  assert.equal(
    classifyFormSubmitResponse(true, {
      success: 'true',
      message: 'Please activate your form via email first.',
    }),
    'activation-pending'
  );

  // Failures and non-OK HTTP responses return failed
  assert.equal(
    classifyFormSubmitResponse(false, { success: 'true' }),
    'failed'
  );
  assert.equal(
    classifyFormSubmitResponse(true, { success: 'false', message: 'Error' }),
    'failed'
  );
  assert.equal(classifyFormSubmitResponse(true, null), 'failed');
});

test('buildFeedbackMailtoUrl builds properly encoded fallback mailto link', () => {
  const url = buildFeedbackMailtoUrl(
    {
      type: 'saran',
      name: 'Andi',
      email: 'andi@example.com',
      message: 'Mohon tambah panduan AI untuk guru.',
      consent: true,
      honeypot: '',
    },
    'id'
  );

  assert.ok(url.startsWith('mailto:nura.digital10@gmail.com?subject='));
  assert.ok(url.includes(encodeURIComponent('[PolaAI] Saran')));
  assert.ok(url.includes(encodeURIComponent('Mohon tambah panduan AI untuk guru.')));
});
