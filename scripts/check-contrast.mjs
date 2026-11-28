import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

function block(pattern) {
  const match = css.match(pattern);
  if (!match) throw new Error(`Token block not found: ${pattern}`);
  return match[1];
}

function variables(source) {
  return Object.fromEntries(
    [...source.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((match) => [match[1], match[2]]),
  );
}

const themes = {
  dark: variables(block(/:root,\s*\[data-theme='dark'\]\s*\{([\s\S]*?)\}/)),
  light: variables(block(/\[data-theme='light'\]\s*\{([\s\S]*?)\}/)),
};

function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/../g)
    .map((part) => {
      const value = parseInt(part, 16) / 255;
      return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a, b) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

const pairs = [
  ['text', 'bg'],
  ['text', 'surface'],
  ['text', 'surface-raised'],
  ['text', 'surface-sunken'],
  ['text-muted', 'bg'],
  ['text-muted', 'surface'],
  ['text-muted', 'surface-raised'],
  ['text-muted', 'surface-sunken'],
  ['accent-text', 'bg'],
  ['accent-text', 'surface'],
  ['accent-text', 'surface-raised'],
  ['accent-text', 'surface-sunken'],
  ['cyan', 'bg'],
  ['cyan', 'surface'],
  ['cyan', 'surface-raised'],
  ['cyan', 'surface-sunken'],
  ['gold', 'bg'],
  ['gold', 'surface'],
  ['gold', 'surface-sunken'],
  ['on-accent', 'accent'],
  ['on-accent', 'accent-hover'],
];

let failures = 0;

for (const [theme, tokens] of Object.entries(themes)) {
  console.log(`\n${theme} theme`);
  for (const [foreground, background] of pairs) {
    const fg = tokens[`color-${foreground}`];
    const bg = tokens[`color-${background}`];
    if (!fg || !bg) throw new Error(`Missing token pair in ${theme}: ${foreground}/${background}`);
    const ratio = contrast(fg, bg);
    const status = ratio >= 4.5 ? 'PASS' : 'FAIL';
    if (ratio < 4.5) failures += 1;
    console.log(`  ${status} ${ratio.toFixed(2)}:1  ${foreground} on ${background}`);
  }
}

console.log(`\n${failures === 0 ? 'All pairs meet 4.5:1.' : `${failures} pair(s) below 4.5:1.`}`);
process.exitCode = failures === 0 ? 0 : 1;
