import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const htmlPath = new URL('../dist/index.html', import.meta.url);
const imagePath = new URL('../public/og-image.png', import.meta.url);
const marker = '<!-- social-image-meta -->';

if (!existsSync(htmlPath)) {
  console.error('dist/index.html was not found. Run `vite build` before injecting social metadata.');
  process.exit(1);
}

const html = readFileSync(htmlPath, 'utf8');
if (!html.includes(marker)) {
  console.error('Social metadata marker was not found in dist/index.html.');
  process.exit(1);
}

const hasSocialImage = existsSync(imagePath);
const metadata = hasSocialImage
  ? [
      '<meta property="og:image" content="/og-image.png" />',
      '<meta property="og:image:type" content="image/png" />',
      '<meta property="og:image:alt" content="Portfolio preview for Amanuel Asmare Tegegne" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    ].join('\n    ')
  : '<meta name="twitter:card" content="summary" />';

writeFileSync(htmlPath, html.replace(marker, metadata));

if (hasSocialImage) {
  console.log('Social metadata: public/og-image.png found; image tags added.');
} else {
  console.log('Social metadata: public/og-image.png not found; summary card used.');
}
