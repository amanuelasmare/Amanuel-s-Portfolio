import type { Project } from '../data/types';
import { useTranslation } from '../i18n';
import styles from './ProjectPreview.module.css';

export default function ProjectPreview({ project }: { project: Project }) {
  const { t } = useTranslation();
  const name = t(project.nameKey) ?? '';

  if (project.screenshot) {
    return (
      <img
        className={styles.preview}
        src={project.screenshot}
        alt={t('project.preview.alt', { name }) ?? name}
        width={480}
        height={260}
      />
    );
  }

  return (
    <div className={styles.preview} role="img" aria-label={t('project.preview.abstract') ?? undefined}>
      <svg viewBox="0 0 480 260" fill="none" aria-hidden="true" focusable="false">
        <rect width="480" height="260" fill="var(--color-surface-sunken)" />
        <path d="M0 44h480" stroke="var(--color-border-strong)" />
        <g fill="var(--color-border-strong)">
          <circle cx="20" cy="22" r="4" />
          <circle cx="36" cy="22" r="4" />
          <circle cx="52" cy="22" r="4" />
        </g>
        <g className={styles.bars} stroke="var(--color-cyan)" strokeLinecap="round" strokeWidth="6" opacity="0.65">
          <path d="M40 92h120" />
          <path d="M40 124h210" />
          <path d="M40 156h160" />
          <path d="M40 188h248" />
        </g>
        <g stroke="var(--color-accent)" strokeWidth="2" opacity="0.8">
          <path d="M330 70h110v110H330z" />
          <path d="M350 96h70M350 120h70M350 144h44" />
        </g>
        <circle className={styles.pulse} cx="414" cy="206" r="7" fill="var(--color-gold)" />
      </svg>
    </div>
  );
}
