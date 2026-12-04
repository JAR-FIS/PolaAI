/**
 * PolaAI v2.0 — Phase 1 Design Foundation Tokens
 * Isolated from v1.5.8 baseline so existing production UI remains untouched.
 */

export interface V2ColorPalette {
  brand: string;
  primaryAction: string;
  primaryActionHover: string;
  softAccent: string;
  surface: string;
  background: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
}

export const V2_COLORS_LIGHT: V2ColorPalette = {
  brand: '#523596',
  primaryAction: '#6D42C7',
  primaryActionHover: '#5B35AF',
  softAccent: '#F3EFFB',
  surface: '#FFFFFF',
  background: '#F8F9FC',
  textPrimary: '#182230',
  textSecondary: '#526071',
  border: '#E4E7EC',
};

export const V2_COLORS_DARK: V2ColorPalette = {
  brand: '#9B7EF0',
  primaryAction: '#7D55D6',
  primaryActionHover: '#8E68E4',
  softAccent: '#231D3A',
  surface: '#161523',
  background: '#0F0E17',
  textPrimary: '#F3F5F8',
  textSecondary: '#A4AEBD',
  border: '#29273D',
};

export const V2_TYPOGRAPHY = {
  fontSans: '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  fontMono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  bodySizePx: 16,
  headingMinPx: 18,
  headingMaxPx: 48,
  scale: [
    { name: 'Display Hero', size: '48px (mobile 32px)', weight: '700', lineHeight: '1.14', usage: 'Headline utama Beranda' },
    { name: 'Page Heading (H1)', size: '32px (mobile 26px)', weight: '700', lineHeight: '1.22', usage: 'Judul halaman panduan & direktori' },
    { name: 'Section Heading (H2)', size: '24px (mobile 20px)', weight: '700', lineHeight: '1.3', usage: 'Judul bagian utama' },
    { name: 'Card / Group Title (H3)', size: '18px', weight: '600', lineHeight: '1.4', usage: 'Judul jalur, panduan pilihan, sub-bagian' },
    { name: 'Body', size: '16px', weight: '400', lineHeight: '1.65', usage: 'Paragraf penjelasan & langkah kerja' },
    { name: 'Secondary / Meta', size: '14px', weight: '500', lineHeight: '1.5', usage: 'Metadata teks tanpa pill, navigasi, label form' },
    { name: 'Technical / Prompt', size: '14px', weight: '400', lineHeight: '1.65', usage: 'Template Master Prompt (JetBrains Mono)' },
  ],
} as const;

export const V2_SPACING_SCALE_PX = [4, 8, 12, 16, 24, 32, 48, 64] as const;

export const V2_RADIUS_SCALE_PX = {
  sm: 8,
  md: 12,
  lg: 16,
} as const;

export const V2_LAYOUT_WIDTHS = {
  shellMaxPx: 1120,
  contentMaxPx: 960,
  readingMaxPx: 760,
} as const;

export interface V2TokenSwatch {
  id: string;
  label: string;
  lightHex: string;
  darkHex: string;
  role: string;
}

export const V2_TOKEN_SWATCHES: V2TokenSwatch[] = [
  { id: 'brand', label: 'Brand', lightHex: V2_COLORS_LIGHT.brand, darkHex: V2_COLORS_DARK.brand, role: 'Identitas utama PolaAI & highlight aktif' },
  { id: 'primaryAction', label: 'Primary Action', lightHex: V2_COLORS_LIGHT.primaryAction, darkHex: V2_COLORS_DARK.primaryAction, role: 'Tombol aksi utama & fokus input' },
  { id: 'softAccent', label: 'Soft Accent', lightHex: V2_COLORS_LIGHT.softAccent, darkHex: V2_COLORS_DARK.softAccent, role: 'Permukaan aksen lembut & status aktif ringan' },
  { id: 'surface', label: 'Surface', lightHex: V2_COLORS_LIGHT.surface, darkHex: V2_COLORS_DARK.surface, role: 'Kartu konten, header, panel fokus' },
  { id: 'background', label: 'Background', lightHex: V2_COLORS_LIGHT.background, darkHex: V2_COLORS_DARK.background, role: 'Kanvas halaman netral (60% porsi visual)' },
  { id: 'textPrimary', label: 'Text Primary', lightHex: V2_COLORS_LIGHT.textPrimary, darkHex: V2_COLORS_DARK.textPrimary, role: 'Judul & teks utama (kontras tinggi AA+)' },
  { id: 'textSecondary', label: 'Text Secondary', lightHex: V2_COLORS_LIGHT.textSecondary, darkHex: V2_COLORS_DARK.textSecondary, role: 'Deskripsi, metadata, teks pendukung' },
  { id: 'border', label: 'Border', lightHex: V2_COLORS_LIGHT.border, darkHex: V2_COLORS_DARK.border, role: 'Garis pemisah tipis 1px tanpa shadow berat' },
];
