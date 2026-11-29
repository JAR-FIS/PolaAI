import type {
  DigitalProductsConfig,
  DonationConfig,
} from '../types/playbook';

/**
 * Approved Owner configuration for #/produk-digital (PolaAI v1.1).
 * Extensible via `items` array for future curated catalog phases without
 * fabricating unverified listings today.
 */
export const DIGITAL_PRODUCTS_CONFIG: DigitalProductsConfig = {
  heading: 'Ribuan tutorial & template produk digital siap pakai',
  badgeText: 'Gratis · Akses Eksternal',
  description:
    'Kumpulan tutorial dan template produk digital dibagikan secara gratis oleh Owner PolaAI sebagai pelengkap belajar dan praktik mandiri. Seluruh berkas tersimpan di folder Google Drive eksternal yang dapat Anda buka langsung melalui tombol di bawah ini.',
  externalUrl:
    'https://drive.google.com/drive/folders/1_oGdb6nd3FuMoo8Ivl2mYkOrz8xLkj1A?usp=sharing',
  externalPlatformName: 'Google Drive',
  externalNotice:
    'Mengklik tombol akses akan membuka tab baru menuju Google Drive di luar situs PolaAI.',
  ctaLabel: 'Buka Folder Google Drive (Gratis)',
  isFree: true,
  items: [],
};

/**
 * Approved Owner configuration for #/donasi (PolaAI v1.1).
 * Static informational display only — strictly no payment gateway, checkout,
 * QR generator, nominal form, or server-side donation tracking.
 */
export const DONATION_CONFIG: DonationConfig = {
  pageTitle: 'Dukung Pengembangan PolaAI',
  subtitle:
    'PolaAI dapat digunakan secara gratis sebagai panduan pola kerja AI & workbench Master Prompt. Jika bermanfaat, Anda dapat memberikan dukungan sukarela.',
  bankName: 'Bank Syariah Indonesia (BSI)',
  accountNumber: '7307380506',
  maskedAccountHolder: 'F**** **K*R**',
  purpose:
    'Dukungan biaya ngopi developer serta pemeliharaan dan pengembangan konten PolaAI agar tetap gratis dan terawat.',
  transparencyNote:
    'Halaman ini hanya menampilkan informasi rekening statis dari Owner PolaAI. Tidak ada gerbang pembayaran, formulir konfirmasi, ataupun pemrosesan transaksi di dalam situs ini.',
};
