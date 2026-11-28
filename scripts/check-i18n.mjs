import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const en = read('../src/locales/en.json');
const am = read('../src/locales/am.json');

// Proper nouns and technical labels that must stay in their original form.
const allowlist = new Set([
  'Addis Ababa, Ethiopia',
  'Daily Report Management System',
  'AI Fundamentals',
  'Data Science Fundamental',
  'Programming Fundamental',
  'Android Development in My Hand',
  'GitHub',
  'LinkedIn',
  'session.log',
  'identity.sh',
  '$ whoami',
  '$ role',
  '$ location',
  '$ stack',
]);

const enKeys = Object.keys(en).sort();
const amKeys = Object.keys(am).sort();
const failures = [];

for (const key of enKeys) {
  if (!Object.prototype.hasOwnProperty.call(am, key)) failures.push(`Missing in am.json: ${key}`);
}
for (const key of amKeys) {
  if (!Object.prototype.hasOwnProperty.call(en, key)) failures.push(`Missing in en.json: ${key}`);
}

for (const key of enKeys.filter((item) => Object.prototype.hasOwnProperty.call(am, item))) {
  const english = en[key];
  const amharic = am[key];
  if (typeof english !== 'string' || typeof amharic !== 'string') {
    failures.push(`Non-string value for: ${key}`);
    continue;
  }
  if (english.trim() === '' || amharic.trim() === '') {
    failures.push(`Empty value for: ${key}`);
  }
  if (english === amharic && !allowlist.has(english)) {
    failures.push(`Amharic value identical to English for: ${key} ("${english}")`);
  }
}

if (failures.length > 0) {
  console.error(`i18n check failed with ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`i18n check passed: ${enKeys.length} keys in both locales, no unapproved identical values.`);
