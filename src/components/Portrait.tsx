import { profile } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './Portrait.module.css';

export default function Portrait() {
  const { t } = useTranslation();

  if (profile.portraitUrl) {
    return (
      <img
        className={styles.image}
        src={profile.portraitUrl}
        alt={t('hero.portrait.alt') ?? profile.name}
        width={320}
        height={320}
      />
    );
  }

  return (
    <div className={styles.abstract} role="img" aria-label={t('hero.portrait.abstract') ?? undefined}>
      <svg viewBox="0 0 320 320" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="portraitFade" x1="0" y1="0" x2="320" y2="320">
            <stop offset="0" stopColor="var(--color-accent)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--color-cyan)" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="288" height="288" rx="24" fill="url(#portraitFade)" />
        <g className={styles.grid} stroke="var(--color-border-strong)" strokeWidth="1">
          <path d="M16 96h288M16 176h288M16 256h288M96 16v288M176 16v288M256 16v288" />
        </g>
        <g className={styles.trace} stroke="var(--color-cyan)" strokeWidth="2" strokeLinecap="round">
          <path d="M40 240h56l40-64h56l40-96h48" />
          <path d="M40 264h88l48-48h72" />
        </g>
        <g fill="var(--color-accent-text)">
          <circle cx="96" cy="176" r="5" />
          <circle cx="192" cy="176" r="5" />
          <circle cx="232" cy="80" r="5" />
          <circle cx="176" cy="216" r="5" />
        </g>
        <g className={styles.ring} stroke="var(--color-gold)" strokeWidth="1.5" opacity="0.7">
          <circle cx="160" cy="160" r="92" />
          <circle cx="160" cy="160" r="124" />
        </g>
      </svg>
    </div>
  );
}
