import { CheckCircle2, Maximize2, Music2, Sparkles } from 'lucide-react';
import type { MockupKind, MockupPreviewConfig } from '../types/playbook';
import { parseInlineCodeTokens } from '../utils/workflowUtils';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiTranslations';

interface MockupPreviewCardProps {
  config: MockupPreviewConfig;
  sampleTitle: string;
  onExpand?: () => void;
  expanded?: boolean;
}

function renderDomainMockup(kind: MockupKind, expanded: boolean) {
  const textScale = expanded ? 'text-xs' : 'text-[10px]';

  switch (kind) {
    case 'motion-ui-explainer':
      return (
        <div
          data-testid="motion-ui-explainer-mockup"
          className={`flex h-full flex-col justify-between gap-2.5 bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-purple-100 pb-2 dark:border-purple-900/50">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-bold text-[#523596] dark:text-purple-200">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
              <span className="truncate">Motion UI Explainer · 16:9 (4 Adegan)</span>
            </span>
            <span className="shrink-0 font-mono text-[#7C3AED] tabular-nums dark:text-purple-300">
              00:30 · 60 FPS
            </span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2">
            {[
              { time: '00:00–00:05', label: '01 Masalah', desc: 'Teks kinetik: Rekap manual lambat & rawan selisih' },
              { time: '00:05–00:14', label: '02 Zoom UI', desc: 'Sorotan tombol & alur aplikasi otomatis' },
              { time: '00:14–00:24', label: '03 Grafik Dampak', desc: 'Angka bergerak: hemat 3 jam/minggu' },
              { time: '00:24–00:30', label: '04 Outro CTA', desc: 'Logo bersih + ajakan coba gratis' },
            ].map((scene, idx) => (
              <div
                key={scene.label}
                className={`flex flex-col justify-between rounded-xl border p-2 ${
                  idx === 1
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'border-purple-100 bg-[#FFFFFF] text-slate-800 dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-1 font-mono text-[9px] opacity-80 tabular-nums">
                  <span>{scene.label}</span>
                  <span>{scene.time}</span>
                </div>
                <p className="mt-1 leading-snug opacity-90">{scene.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'audio-jingle':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#F6F4FF] p-4 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between gap-2 border-b border-purple-100 pb-2 dark:border-purple-900/50">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
              <Music2 className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-300" aria-hidden="true" />
              <span className="truncate">Google Flow Music · Master Track</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[#7C3AED] tabular-nums dark:text-purple-300">
              114 BPM · G Maj
            </span>
          </div>
          <div className="flex h-16 items-center gap-1 rounded-xl border border-purple-100 bg-[#FFFFFF] px-3 py-2 dark:border-purple-900/40 dark:bg-[#1E1933]">
            {[28, 45, 72, 92, 65, 84, 52, 96, 80, 60, 88, 70, 50, 76, 90, 62, 40, 55, 78, 42].map(
              (height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-full ${
                    idx >= 3 && idx <= 14
                      ? 'bg-[#7C3AED] dark:bg-[#8B5CF6]'
                      : 'bg-purple-200 dark:bg-purple-900/70'
                  }`}
                />
              )
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center font-mono tabular-nums">
            <div className="rounded-lg bg-[#FFFFFF] py-1.5 text-slate-600 dark:bg-[#1E1933] dark:text-slate-300">
              00:00 Intro
            </div>
            <div className="rounded-lg bg-[#7C3AED] py-1.5 font-semibold text-white dark:bg-[#8B5CF6]">
              00:05 Hook
            </div>
            <div className="rounded-lg bg-[#FFFFFF] py-1.5 text-slate-600 dark:bg-[#1E1933] dark:text-slate-300">
              00:15 Tagline
            </div>
          </div>
        </div>
      );

    case 'poster-selling':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#FFF1F6] p-3.5 sm:p-4 dark:bg-[#231528] ${textScale}`}>
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-semibold text-rose-700 dark:text-rose-300">
              PROMO AKHIR BULAN
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-md bg-[#7C3AED] px-2 py-0.5 font-mono font-semibold text-white">
              HEMAT 35%
            </span>
          </div>
          <div className="rounded-xl border border-rose-100 bg-[#FFFFFF] p-3 text-center shadow-xs dark:border-rose-900/40 dark:bg-[#1E1933]">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Kulit Tenang &amp; Lembap dalam 7 Hari
            </div>
            <div className="mt-1 text-slate-500 dark:text-slate-400">
              Zona Fokus Produk + Negative Space Tipografi 35%
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#523596] px-3 py-2 font-semibold text-white dark:bg-[#7C3AED]">
            <span>Pesan Paket 3-in-1 Sekarang</span>
            <span className="shrink-0 font-mono tabular-nums">Rp 189rb</span>
          </div>
        </div>
      );

    case 'poster-carousel':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#523596] dark:text-purple-200">
              Struktur Carousel 7 Slide (4:5)
            </span>
            <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
              Swipe →
            </span>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {[
              { no: '01', title: 'Cover Hook', desc: 'Judul pemantik penasaran' },
              { no: '03', title: 'Poin Inti', desc: '1 ide & visual bersih' },
              { no: '07', title: 'Ringkasan', desc: 'CTA Simpan & Bagikan' },
            ].map((slide, idx) => (
              <div
                key={slide.no}
                className={`flex flex-col justify-between rounded-xl border p-2.5 ${
                  idx === 0
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'border-purple-100 bg-[#FFFFFF] text-slate-800 dark:border-purple-900/40 dark:bg-[#1E1933] dark:text-slate-100'
                }`}
              >
                <span className="font-mono text-[9px] opacity-75 tabular-nums">
                  Slide {slide.no}
                </span>
                <div>
                  <div className="font-semibold">{slide.title}</div>
                  <div className="mt-0.5 opacity-80">{slide.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'bank-content':
      return (
        <div className={`flex h-full flex-col justify-between gap-2 bg-[#FFFFFF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between gap-2 border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="truncate font-semibold text-slate-900 dark:text-white">
              Bank Content · Kalender 30 Hari
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[#7C3AED] tabular-nums dark:text-purple-300">
              4 Pilar Aktif
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { hari: 'Senin', pilar: 'Edukasi', format: 'Carousel 7 Slide', kpi: 'Save' },
              { hari: 'Rabu', pilar: 'Relate', format: 'Reels 25 detik', kpi: 'Share' },
              { hari: 'Jumat', pilar: 'Konversi', format: 'Poster Promo', kpi: 'Klik WA' },
            ].map((row) => (
              <div
                key={row.hari}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#F6F4FF]/80 px-2.5 py-1.5 dark:bg-[#1E1933]"
              >
                <span className="min-w-0 truncate font-semibold text-[#523596] dark:text-purple-200">
                  {row.hari} · {row.pilar}
                </span>
                <span className="min-w-0 truncate text-slate-600 dark:text-slate-300">{row.format}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[#7C3AED] dark:text-purple-300">{row.kpi}</span>
              </div>
            ))}
          </div>
          <div className="text-slate-500 tabular-nums dark:text-slate-400">
            Siap salin langsung ke Notion / Google Sheets
          </div>
        </div>
      );

    case 'deck-pitching':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#523596] p-4 text-white dark:bg-[#231845] ${textScale}`}>
          <div className="flex items-center justify-between opacity-85">
            <span className="font-mono tabular-nums">Slide 07 / 10 · Traksi</span>
            <span>Pitch Deck 16:9</span>
          </div>
          <div>
            <div className="text-xs font-bold">
              GMV Tumbuh Rp 1,2 M/Bulan dengan 88% Repeat Order
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 font-mono tabular-nums">
              <div className="rounded-lg bg-white/15 p-2">
                <div className="text-[9px] text-purple-200">Mitra Aktif</div>
                <div className="font-bold">42 Resto</div>
              </div>
              <div className="rounded-lg bg-white/15 p-2">
                <div className="text-[9px] text-purple-200">Susut Panen</div>
                <div className="font-bold">-64%</div>
              </div>
              <div className="rounded-lg bg-white/15 p-2">
                <div className="text-[9px] text-purple-200">Retensi</div>
                <div className="font-bold">88%</div>
              </div>
            </div>
          </div>
          <div className="text-purple-200">
            Dilengkapi Speaker Notes 6 menit &amp; 5 jawaban Q&amp;A kritis
          </div>
        </div>
      );

    case 'deck-produk':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#F6F4FF] p-4 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between gap-2 border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="truncate font-semibold text-[#523596] dark:text-purple-200">
              Peluncuran Produk · PolaKas
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-slate-500 tabular-nums dark:text-slate-400">
              9 Slide 16:9
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="font-semibold text-slate-500 dark:text-slate-400">Cara Lama</div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                Rekap manual tiap malam, selisih kas sulit dilacak.
              </p>
            </div>
            <div className="rounded-xl border border-[#7C3AED] bg-[#FFFFFF] p-2.5 dark:border-[#8B5CF6] dark:bg-[#1E1933]">
              <div className="font-semibold text-[#7C3AED] dark:text-purple-300">Dengan Produk</div>
              <p className="mt-1 text-slate-800 dark:text-slate-100">
                Laporan laba otomatis terkirim ke WA pemilik.
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-[#7C3AED] px-3 py-1.5 text-center font-semibold text-white dark:bg-[#8B5CF6]">
            Demo Langsung + QR Uji Coba Gratis
          </div>
        </div>
      );

    case 'deck-ajar':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#FFFFFF] p-4 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="font-semibold text-[#523596] dark:text-purple-200">
              Slide Ajar Visual · IPA Fase E
            </span>
            <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
              10 Slide
            </span>
          </div>
          <div className="rounded-xl bg-[#F6F4FF] p-3 dark:bg-[#1E1933]">
            <div className="font-semibold text-[#7C3AED] dark:text-purple-300">
              Slide 02 · Pertanyaan Pemantik
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-200">
              &ldquo;Apa yang terjadi pada hasil panen sawah jika populasi burung hantu menurun drastis?&rdquo;
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
            <span>Font 24pt+ Ramah Proyektor</span>
            <span>Termasuk Mini-Kuis</span>
          </div>
        </div>
      );

    case 'fullstack-architecture':
      return (
        <div className={`flex h-full flex-col justify-between gap-2.5 bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between gap-2 border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="truncate font-semibold text-slate-800 dark:text-slate-100">
              Pola Multi-Role · Lintas Proyek
            </span>
            <span className="shrink-0 font-mono text-[10px] text-[#7C3AED] dark:text-purple-300">
              Owner Gate
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="font-semibold text-[#7C3AED] dark:text-purple-300">
                Agent A · Planner
              </div>
              <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-300">
                <li>1. Discovery &amp; PRD</li>
                <li>2. Arsitektur &amp; Scope</li>
                <li>3. Kriteria Penerimaan</li>
              </ul>
            </div>
            <div className="rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="font-semibold text-slate-800 dark:text-slate-100">
                Agent B · Executor
              </div>
              <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-300">
                <li>1. Eksekusi Bertahap</li>
                <li>2. Uji &amp; Refactor Aman</li>
                <li>3. Laporan Perubahan</li>
              </ul>
            </div>
          </div>
          <div className="truncate rounded-xl border border-purple-200/80 bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-[10px] text-[#523596] dark:border-purple-800/50 dark:bg-[#1E1933] dark:text-purple-200">
            Owner Approval → Handoff Spec → Build &amp; Verifikasi
          </div>
        </div>
      );

    case 'saas-kanban':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#F6F4FF] p-3 dark:bg-[#161229] ${textScale}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              KerjaRapi · Sprint 14
            </span>
            <span className="shrink-0 font-mono text-[#7C3AED] tabular-nums dark:text-purple-300">
              12 / 15 Selesai
            </span>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1.5">
            {[
              { col: 'Rencana', items: ['Integrasi QRIS', 'Export CSV'] },
              { col: 'Proses', items: ['API Mutasi', 'Dark Mode'] },
              { col: 'Selesai', items: ['Login SSO', 'Skema DB'] },
            ].map((lane) => (
              <div
                key={lane.col}
                className="min-w-0 rounded-xl border border-purple-100 bg-[#FFFFFF] p-1.5 dark:border-purple-900/40 dark:bg-[#1E1933]"
              >
                <div className="mb-1.5 truncate font-semibold text-slate-700 dark:text-slate-200">
                  {lane.col}
                </div>
                <div className="space-y-1.5">
                  {lane.items.map((item) => (
                    <div
                      key={item}
                      className="truncate rounded-lg bg-[#F6F4FF] px-1.5 py-1 text-slate-600 dark:bg-[#161229] dark:text-slate-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'portfolio-cv':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#FFFFFF] p-4 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-start justify-between gap-2 border-b border-purple-100 pb-2.5 dark:border-purple-900/40">
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Raka Pratama
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                Product Designer &amp; Frontend Engineer
              </div>
            </div>
            <span className="rounded-lg bg-[#7C3AED] px-2.5 py-1 font-medium text-white dark:bg-[#8B5CF6]">
              Unduh CV
            </span>
          </div>
          <div className="my-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-purple-100 bg-[#F6F4FF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="font-semibold text-slate-800 dark:text-slate-100">
                Kasir UMKM App
              </div>
              <div className="mt-0.5 text-[#7C3AED] dark:text-purple-300">
                +42% kecepatan transaksi
              </div>
            </div>
            <div className="rounded-xl border border-purple-100 bg-[#F6F4FF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
              <div className="font-semibold text-slate-800 dark:text-slate-100">
                Design System Bank
              </div>
              <div className="mt-0.5 text-[#7C3AED] dark:text-purple-300">
                64 komponen WCAG AA
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span>Jakarta, Indonesia</span>
            <span className="font-mono">raka@studio.id</span>
          </div>
        </div>
      );

    case 'mobile-catalog':
      return (
        <div className={`flex h-full items-center justify-center bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex h-full w-full max-w-[240px] flex-col justify-between rounded-xl border border-purple-100 bg-[#FFFFFF] p-3 dark:border-purple-900/40 dark:bg-[#1E1933]">
            <div className="flex items-center justify-between border-b border-purple-100 pb-1.5 dark:border-purple-900/40">
              <span className="font-bold text-slate-900 dark:text-white">
                Dapur Roti Pagi
              </span>
              <span className="font-mono text-[#7C3AED] dark:text-purple-300">
                2 item
              </span>
            </div>
            <div className="space-y-1.5 py-1.5">
              <div className="flex items-center justify-between rounded-lg bg-[#F6F4FF] px-2 py-1.5 dark:bg-[#161229]">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Sourdough Country
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                  Rp 48.000
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#F6F4FF] px-2 py-1.5 dark:bg-[#161229]">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Kopi Susu 500ml
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                  Rp 35.000
                </span>
              </div>
            </div>
            <div className="rounded-lg bg-[#7C3AED] px-2.5 py-1.5 text-center font-semibold text-white dark:bg-[#8B5CF6]">
              Pesan via WhatsApp · Rp 83.000
            </div>
          </div>
        </div>
      );

    case 'dashboard-redesign':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Omzet Bulan Ini', val: 'Rp 284 jt' },
              { label: 'Klien Aktif', val: '1.240' },
              { label: 'Retensi', val: '94,8%' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-purple-100 bg-[#FFFFFF] p-2 dark:border-purple-900/40 dark:bg-[#1E1933]"
              >
                <div className="truncate text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </div>
                <div className="mt-0.5 font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                  {kpi.val}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex-1 rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
            <div className="mb-2 flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                Tren Pertumbuhan Mingguan
              </span>
              <span className="font-mono text-[#7C3AED] dark:text-purple-300">
                +18,4%
              </span>
            </div>
            <div className="flex h-14 items-end gap-1.5 pt-1">
              {[42, 58, 50, 72, 68, 86, 95].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-sm ${
                    i === 6
                      ? 'bg-[#7C3AED] dark:bg-[#8B5CF6]'
                      : 'bg-purple-200 dark:bg-purple-900/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'checkout-upgrade':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className={`grid flex-1 gap-2.5 ${expanded ? 'grid-cols-1 sm:grid-cols-5' : 'grid-cols-1'}`}>
            <div className={`${expanded ? 'sm:col-span-3' : ''} space-y-1.5 rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]`}>
              <div className="font-semibold text-slate-800 dark:text-slate-100">
                Metode Pembayaran
              </div>
              <div className="rounded-lg border border-[#7C3AED] bg-[#F6F4FF] px-2 py-1 font-medium text-[#523596] dark:border-[#8B5CF6] dark:bg-[#261E45] dark:text-purple-200">
                QRIS Instan (Otomatis)
              </div>
              <div className="rounded-lg border border-purple-100 px-2 py-1 text-slate-600 dark:border-purple-900/40 dark:text-slate-300">
                Virtual Account BCA
              </div>
            </div>
            <div className={`${expanded ? 'sm:col-span-2' : ''} flex flex-col justify-between gap-2 rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]`}>
              <div className="space-y-1">
                <div className="font-semibold text-slate-800 dark:text-slate-100">
                  Ringkasan
                </div>
                <div className="flex justify-between gap-2 text-slate-500 tabular-nums dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>230rb</span>
                </div>
                <div className="flex justify-between gap-2 text-slate-500 tabular-nums dark:text-slate-400">
                  <span>Ongkir</span>
                  <span>15rb</span>
                </div>
              </div>
              <div className="rounded-lg bg-[#7C3AED] px-2 py-1.5 text-center font-semibold text-white tabular-nums dark:bg-[#8B5CF6]">
                Bayar Rp 245rb
              </div>
            </div>
          </div>
        </div>
      );

    case 'excel-surat':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#FFFFFF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="font-semibold text-slate-900 dark:text-white">
              Sheet: Surat_Keluar (Otomatis)
            </span>
            <span className="shrink-0 font-mono text-emerald-700 dark:text-emerald-400">
              =TEXT(ROW()-1,&quot;000&quot;)
            </span>
          </div>
          <div className="my-2 overflow-x-auto rounded-xl border border-purple-100 dark:border-purple-900/40">
            <table className="w-full min-w-[230px] text-left font-mono">
              <thead className="bg-[#F6F4FF] text-slate-500 dark:bg-[#1E1933] dark:text-slate-400">
                <tr>
                  <th className="whitespace-nowrap px-2 py-1.5 font-medium">No. Surat</th>
                  <th className="whitespace-nowrap px-2 py-1.5 font-medium">Perihal</th>
                  <th className="whitespace-nowrap px-2 py-1.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-100/80 dark:divide-purple-900/40">
                <tr>
                  <td className="whitespace-nowrap px-2 py-1.5 text-[#7C3AED] dark:text-purple-300">001/ADM/XI/26</td>
                  <td className="whitespace-nowrap px-2 py-1.5 font-sans text-slate-700 dark:text-slate-200">Undangan Rapat</td>
                  <td className="whitespace-nowrap px-2 py-1.5 font-sans text-emerald-700 dark:text-emerald-400">Selesai</td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-2 py-1.5 text-[#7C3AED] dark:text-purple-300">002/FIN/XI/26</td>
                  <td className="whitespace-nowrap px-2 py-1.5 font-sans text-slate-700 dark:text-slate-200">Invoice Klien</td>
                  <td className="whitespace-nowrap px-2 py-1.5 font-sans text-amber-700 dark:text-amber-400">Diproses</td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-2 py-1.5 text-[#7C3AED] dark:text-purple-300">003/HRD/XI/26</td>
                  <td className="whitespace-nowrap px-2 py-1.5 font-sans text-slate-700 dark:text-slate-200">Surat Tugas</td>
                  <td className="whitespace-nowrap px-2 py-1.5 font-sans text-emerald-700 dark:text-emerald-400">Selesai</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-slate-500 tabular-nums dark:text-slate-400">
            <span>Total Arsip: 148 surat</span>
            <span>Tervalidasi 100%</span>
          </div>
        </div>
      );

    case 'excel-hpp':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#FFFFFF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="font-semibold text-slate-900 dark:text-white">
              Kalkulator HPP · Kopi Susu 500ml
            </span>
            <span className="shrink-0 font-semibold text-emerald-700 dark:text-emerald-400">
              Status: AMAN
            </span>
          </div>
          <div className="my-2 space-y-1.5 font-mono tabular-nums">
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F6F4FF]/70 px-2.5 py-1.5 dark:bg-[#1E1933]">
              <span className="min-w-0 truncate font-sans text-slate-600 dark:text-slate-300">Total HPP Bahan + Kemasan</span>
              <span className="shrink-0 font-semibold text-slate-900 dark:text-white">Rp 14.200</span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F6F4FF]/70 px-2.5 py-1.5 dark:bg-[#1E1933]">
              <span className="min-w-0 truncate font-sans text-slate-600 dark:text-slate-300">Harga Jual Direct (Margin 59%)</span>
              <span className="shrink-0 font-semibold text-slate-900 dark:text-white">Rp 35.000</span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F6F4FF] px-2.5 py-1.5 ring-1 ring-purple-200 dark:bg-[#261E45] dark:ring-purple-800/50">
              <span className="min-w-0 truncate font-sans font-medium text-[#523596] dark:text-purple-200">Harga Rekomendasi GoFood</span>
              <span className="shrink-0 font-bold text-[#7C3AED] dark:text-purple-200">Rp 44.000</span>
            </div>
          </div>
          <div className="break-words text-slate-500 dark:text-slate-400">
            Rumus: <span className="font-mono">=HPP/(1-Margin-Komisi)</span>
          </div>
        </div>
      );

    case 'finance-pnl':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#FFFFFF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="font-semibold text-slate-900 dark:text-white">
              Laporan Laba Rugi · November 2026
            </span>
            <span className="shrink-0 font-mono font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              Net Margin 28,4%
            </span>
          </div>
          <div className="my-2 space-y-1.5 font-mono tabular-nums">
            <div className="flex items-center justify-between gap-2 text-slate-700 dark:text-slate-200">
              <span className="min-w-0 truncate font-sans">4000 · Pendapatan Usaha</span>
              <span className="shrink-0">Rp 320.000.000</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
              <span className="min-w-0 truncate font-sans">5000 · Beban Pokok (HPP)</span>
              <span className="shrink-0">(Rp 118.400.000)</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
              <span className="min-w-0 truncate font-sans">6000 · Beban Operasional</span>
              <span className="shrink-0">(Rp 110.720.000)</span>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-purple-100 pt-1.5 font-bold text-[#523596] dark:border-purple-900/40 dark:text-purple-200">
              <span className="min-w-0 truncate font-sans">Laba Bersih Operasional</span>
              <span className="shrink-0">Rp 90.880.000</span>
            </div>
          </div>
          <div className="text-slate-500 tabular-nums dark:text-slate-400">
            Cash Runway Aktual: 6,8 bulan aman
          </div>
        </div>
      );

    case 'finance-cashflow':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#F6F4FF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="font-semibold text-slate-900 dark:text-white">
              Proyeksi Kas 12 Bulan &amp; BEP
            </span>
            <span className="shrink-0 font-mono font-semibold text-[#7C3AED] tabular-nums dark:text-purple-300">
              BEP: 1.829 cup/bln
            </span>
          </div>
          <div className="my-2 flex flex-1 items-end gap-1 rounded-xl border border-purple-100 bg-[#FFFFFF] p-2.5 dark:border-purple-900/40 dark:bg-[#1E1933]">
            {[28, 34, 42, 49, 58, 65, 72, 78, 84, 89, 94, 100].map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                <div
                  style={{ height: `${Math.round(val * 0.72)}px` }}
                  className={`w-full rounded-t-xs ${
                    idx >= 4
                      ? 'bg-[#7C3AED] dark:bg-[#8B5CF6]'
                      : 'bg-purple-200 dark:bg-purple-900/60'
                  }`}
                />
                <span className="font-mono text-[8px] text-slate-400 tabular-nums">
                  B{idx + 1}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-slate-500 tabular-nums dark:text-slate-400">
            <span>Titik Impas tercapai di Bulan 5</span>
            <span>Buffer: Rp 96 jt</span>
          </div>
        </div>
      );

    case 'edu-modul':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#FFFFFF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <div className="font-semibold text-slate-900 dark:text-white">
              Modul Ajar IPA · Fase D (Kelas VIII)
            </div>
            <div className="text-slate-500 dark:text-slate-400">
              Sumber Terkurasi: Buku IPA Kemendikbud (NotebookLM)
            </div>
          </div>
          <div className="my-2 space-y-1.5">
            <div className="rounded-xl bg-[#F6F4FF] p-2.5 dark:bg-[#1E1933]">
              <div className="font-semibold text-[#7C3AED] dark:text-purple-300">
                Soal HOTS #1 · Level C4 (Analisis)
              </div>
              <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                Berdasarkan data tagihan listrik sekolah selama 3 bulan, analisislah dua langkah efisiensi energi paling berdampak...
              </p>
            </div>
          </div>
          <div className="flex justify-between text-slate-500 tabular-nums dark:text-slate-400">
            <span>5 PG Kompleks · 2 Uraian</span>
            <span>Kunci &amp; Rubrik Siap</span>
          </div>
        </div>
      );

    case 'edu-rubrik':
      return (
        <div className={`flex h-full flex-col justify-between bg-[#FFFFFF] p-3.5 dark:bg-[#161229] ${textScale}`}>
          <div className="flex items-center justify-between border-b border-purple-100 pb-2 dark:border-purple-900/40">
            <span className="font-semibold text-slate-900 dark:text-white">
              Rubrik Proyek P5 · Skala 1–4
            </span>
            <span className="font-mono text-[#7C3AED] tabular-nums dark:text-purple-300">
              Bobot 100%
            </span>
          </div>
          <div className="my-2 space-y-1.5">
            {[
              { aspek: 'Akurasi Data', bobot: '30%' },
              { aspek: 'Kejelasan Pesan', bobot: '25%' },
              { aspek: 'Kreativitas & Tim', bobot: '45%' },
            ].map((row) => (
              <div
                key={row.aspek}
                className="flex items-center justify-between rounded-lg bg-[#F6F4FF] px-2.5 py-1.5 dark:bg-[#1E1933]"
              >
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  {row.aspek}
                </span>
                <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                  {row.bobot}
                </span>
              </div>
            ))}
          </div>
          <div className="text-slate-500 dark:text-slate-400">
            Termasuk 3 template komentar umpan balik personal
          </div>
        </div>
      );
  }
}

export function MockupPreviewCard({
  config,
  sampleTitle,
  onExpand,
  expanded = false,
}: MockupPreviewCardProps) {
  const { lang } = useLanguage();
  const ui = UI_STRINGS[lang];

  return (
    <div className="space-y-4">
      {/* Crisp Visual Preview Frame */}
      <div
        aria-label={`${ui.inspector.panelSamples}: ${sampleTitle}`}
        className={`overflow-hidden rounded-xl border border-purple-100/90 dark:border-purple-900/40 ${
          expanded ? 'min-h-[340px]' : 'min-h-[210px]'
        }`}
      >
        {renderDomainMockup(config.kind, expanded)}
      </div>

      {/* Caption & Perbesar Trigger */}
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[11px] font-medium text-slate-500 whitespace-nowrap dark:text-slate-400">
          {config.resolutionLabel}
        </span>
        {onExpand && !expanded && (
          <button
            type="button"
            onClick={onExpand}
            aria-label={ui.inspector.expand}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-purple-200/80 bg-[#F6F4FF] px-2.5 py-1.5 text-[11px] font-semibold text-[#523596] transition-colors hover:border-[#7C3AED] hover:bg-purple-100/70 dark:border-purple-800/60 dark:bg-[#161229] dark:text-purple-200 dark:hover:border-purple-500"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.inspector.expand}</span>
          </button>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {config.caption}
      </p>

      {/* Output Highlights */}
      <ul className="space-y-2 rounded-xl bg-[#F6F4FF]/80 p-3.5 text-xs text-slate-600 dark:bg-[#161229] dark:text-slate-300">
        {config.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-purple-400"
              aria-hidden="true"
            />
            <span className="min-w-0 break-words">
              {parseInlineCodeTokens(item).map((token, idx) =>
                token.type === 'code' ? (
                  <code
                    key={idx}
                    className="mx-0.5 rounded-md border border-purple-200/80 bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#523596] dark:border-purple-800/60 dark:bg-[#1E1933] dark:text-purple-200"
                  >
                    {token.content}
                  </code>
                ) : (
                  <span key={idx}>{token.content}</span>
                )
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
