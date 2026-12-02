import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildShareableUrl } from './hashRouter';
import { PLAYBOOK_CATEGORIES } from '../data/playbooks';

const ROOT = process.cwd();

function readPngDimensions(filePath: string): { width: number; height: number } {
  const buf = fs.readFileSync(filePath);
  // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${filePath} must be a valid PNG`);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

test('WS-01 & WS-03: All brand icons, favicons, and Open Graph PNG exist with valid formats and exact dimensions', () => {
  // SVG favicon
  const svgPath = path.join(ROOT, 'public/favicon.svg');
  assert.ok(fs.existsSync(svgPath), 'public/favicon.svg must exist');
  const svgContent = fs.readFileSync(svgPath, 'utf8');
  assert.ok(svgContent.includes('<svg') && svgContent.includes('#523596'));

  // ICO favicon (magic bytes 00 00 01 00)
  const icoPath = path.join(ROOT, 'public/favicon.ico');
  assert.ok(fs.existsSync(icoPath), 'public/favicon.ico must exist');
  const icoBuf = fs.readFileSync(icoPath);
  assert.equal(icoBuf.subarray(0, 4).toString('hex'), '00000100', 'public/favicon.ico must be a valid ICO');
  assert.ok(icoBuf.readUInt16LE(4) >= 2, 'favicon.ico should bundle multiple icon sizes');

  // Raster PNG icons
  assert.deepEqual(readPngDimensions(path.join(ROOT, 'public/favicon-32x32.png')), { width: 32, height: 32 });
  assert.deepEqual(readPngDimensions(path.join(ROOT, 'public/favicon-96x96.png')), { width: 96, height: 96 });
  assert.deepEqual(readPngDimensions(path.join(ROOT, 'public/apple-touch-icon.png')), { width: 180, height: 180 });
  assert.deepEqual(readPngDimensions(path.join(ROOT, 'public/branding/polaai-icon-512.png')), { width: 512, height: 512 });

  // Open Graph PNG 1200x630 and < 500 KB
  const ogPath = path.join(ROOT, 'public/branding/polaai-og.png');
  assert.deepEqual(readPngDimensions(ogPath), { width: 1200, height: 630 });
  const ogSizeBytes = fs.statSync(ogPath).size;
  assert.ok(ogSizeBytes > 10_000 && ogSizeBytes < 500_000, `polaai-og.png should be < 500KB (got ${ogSizeBytes} bytes)`);
});

test('WS-02, WS-03, WS-04: Initial index.html contains complete, non-duplicate SEO, OG, Twitter, and JSON-LD metadata', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  assert.ok(/<html\s+lang="id">/.test(html));
  assert.ok(html.includes('<title>PolaAI — Panduan Praktis Bekerja dengan AI</title>'));
  assert.ok(
    html.includes(
      'content="Panduan gratis untuk bekerja dengan AI. Temukan Playbook, Master Prompt, tutorial, dan pintasan praktis untuk membantu menyelesaikan berbagai pekerjaan."'
    )
  );
  assert.ok(html.includes('<link rel="canonical" href="https://polaai.vercel.app/" />'));
  assert.ok(html.includes('<meta name="theme-color" content="#523596" />'));
  assert.ok(html.includes('<meta name="application-name" content="PolaAI" />'));
  assert.ok(html.includes('<meta name="robots" content="index, follow" />'));

  // Favicon links
  assert.ok(html.includes('href="/favicon.ico"'));
  assert.ok(html.includes('href="/favicon.svg"'));
  assert.ok(html.includes('href="/favicon-32x32.png"'));
  assert.ok(html.includes('href="/favicon-96x96.png"'));
  assert.ok(html.includes('href="/apple-touch-icon.png"'));

  // Open Graph absolute HTTPS image & core tags
  assert.ok(html.includes('property="og:type" content="website"'));
  assert.ok(html.includes('property="og:url" content="https://polaai.vercel.app/"'));
  assert.ok(html.includes('property="og:site_name" content="PolaAI"'));
  assert.ok(html.includes('property="og:image" content="https://polaai.vercel.app/branding/polaai-og.png"'));
  assert.ok(html.includes('property="og:image:width" content="1200"'));
  assert.ok(html.includes('property="og:image:height" content="630"'));
  assert.ok(html.includes('property="og:image:type" content="image/png"'));
  assert.ok(html.includes('property="og:locale" content="id_ID"'));

  // X / Twitter Card without fabricated handles
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
  assert.ok(html.includes('name="twitter:image" content="https://polaai.vercel.app/branding/polaai-og.png"'));
  assert.equal(/twitter:site|twitter:creator/i.test(html), false);

  // Zero duplicate key tags and zero meta keywords stuffing
  assert.equal((html.match(/<title>/g) ?? []).length, 1);
  assert.equal((html.match(/name="description"/g) ?? []).length, 1);
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
  assert.equal(/name="keywords"/i.test(html), false);

  // Valid Schema.org WebSite JSON-LD without fabricated ratings/reviews/social handles
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'JSON-LD script must exist in index.html');
  const parsed = JSON.parse(ldMatch[1]);
  assert.equal(parsed['@context'], 'https://schema.org');
  assert.equal(parsed['@type'], 'WebSite');
  assert.equal(parsed.name, 'PolaAI');
  assert.equal(parsed.url, 'https://polaai.vercel.app/');
  assert.deepEqual(parsed.inLanguage, ['id', 'en']);
  assert.equal('aggregateRating' in parsed, false);
  assert.equal('sameAs' in parsed, false);
});

test('WS-04: robots.txt and sitemap.xml are valid and canonical-only', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Sitemap: https://polaai.vercel.app/sitemap.xml'));

  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<loc>https://polaai.vercel.app/</loc>'));
  assert.equal(sitemap.includes('#/'), false, 'sitemap.xml must not list hash routes');
  assert.equal((sitemap.match(/<url>/g) ?? []).length, 1);
});

test('WS-05: Public directory hygiene excludes internal AI Studio files while preserving active media', () => {
  assert.equal(
    fs.existsSync(path.join(ROOT, 'public/assets/aistudio')),
    false,
    'public/assets/aistudio must not exist in public/'
  );
  assert.ok(
    fs.existsSync(path.join(ROOT, 'public/media/film-pendek-thumbnail.png')),
    'Active film-pendek-thumbnail.png must remain in public/media/'
  );
});

test('WS-06: buildShareableUrl preserves production domain & hash route while stripping stray pre-hash query params', () => {
  const shared = buildShareableUrl(
    'https://polaai.vercel.app/?utm_source=whatsapp#/panduan/video-cinematic/short-movie-cinematic',
    {
      view: 'guide',
      subCategoryId: 'video-cinematic',
      guideId: 'short-movie-cinematic',
    },
    PLAYBOOK_CATEGORIES
  );
  assert.equal(
    shared,
    'https://polaai.vercel.app/#/panduan/video-cinematic/short-movie-cinematic'
  );
});
