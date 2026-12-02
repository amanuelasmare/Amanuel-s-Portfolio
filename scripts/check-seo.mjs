import { existsSync, readFileSync } from 'node:fs';

const htmlPath = new URL('../dist/index.html', import.meta.url);

if (!existsSync(htmlPath)) {
  console.error('dist/index.html was not found. Run `npm run build` before the SEO check.');
  process.exit(1);
}

const html = readFileSync(htmlPath, 'utf8');

const metaTag = (attribute, valuePattern) =>
  new RegExp(`<meta(?=[^>]*${attribute}="${valuePattern}")(?=[^>]*content="[^"]+")(?=[^>]*)[^>]*>`, 'i').test(html);

const checks = [
  ['document language', /<html[^>]*\blang="(?:en|am)"/i.test(html)],
  ['viewport meta', metaTag('name', 'viewport')],
  ['page title', /<title>[^<]+<\/title>/i.test(html)],
  [
    'meta description',
    /<meta(?=[^>]*name="description")(?=[^>]*content="[^"]{40,}")[^>]*>/i.test(html),
  ],
  ['theme-color meta', metaTag('name', 'theme-color')],
  ['Open Graph title', metaTag('property', 'og:title')],
  [
    'Open Graph description',
    /<meta(?=[^>]*property="og:description")(?=[^>]*content="[^"]{40,}")[^>]*>/i.test(html),
  ],
  ['Twitter card', metaTag('name', 'twitter:card')],
  [
    'Person structured data',
    /<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?"@type"\s*:\s*"Person"[\s\S]*?<\/script>/i.test(html),
  ],
  ['no-script summary', /<noscript>[\s\S]*?<h1[\s\S]*?<\/noscript>/i.test(html)],
];

const failures = checks.filter(([, passed]) => !passed).map(([name]) => name);

const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/gi) ?? [];
const ogUrl = html.match(/<meta[^>]*property="og:url"[^>]*>/gi) ?? [];

for (const tag of [...canonical, ...ogUrl]) {
  if (!/https?:\/\//i.test(tag)) {
    failures.push('canonical and og:url entries must use an absolute production URL');
    break;
  }
}

if (failures.length > 0) {
  console.error(`SEO check failed: ${failures.join(', ')}`);
  process.exit(1);
}

console.log(`SEO check passed: ${checks.length} required tags found in dist/index.html.`);
