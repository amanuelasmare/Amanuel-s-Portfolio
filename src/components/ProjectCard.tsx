import type { Project } from '../data/types';
import { useTranslation } from '../i18n';
import { useRecruiterMode } from '../preferences';
import Button from './Button';
import ProjectPreview from './ProjectPreview';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onOpen: () => void;
}

export default function ProjectCard({ project, featured = false, onOpen }: ProjectCardProps) {
  const { t } = useTranslation();
  const { recruiterMode } = useRecruiterMode();
  const status = t(project.statusKey);
  const demo = project.links?.find((link) => link.id === 'demo');
  const source = project.links?.find((link) => link.id === 'source');
  const showPreview = Boolean(project.screenshot) || !recruiterMode;
  const featuredLayout = featured && showPreview;

  return (
    <article className={[styles.card, featuredLayout ? styles.featured : ''].filter(Boolean).join(' ')}>
      {showPreview ? (
        <div className={styles.previewWrap}>
          <ProjectPreview project={project} />
        </div>
      ) : null}

      <div className={styles.content}>
        <span
          className={styles.status}
          aria-label={status ? `${t('aria.projectStatus')}: ${status}` : undefined}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" strokeLinecap="round" />
          </svg>
          {status}
        </span>

        <h3 className={styles.title}>{t(project.nameKey)}</h3>
        {project.organisation ? (
          <p className={styles.organisation}>
            <span className={styles.roleLabel}>{t('project.organisation.label')}</span> {project.organisation}
          </p>
        ) : null}
        <p className={styles.summary}>{t(project.summaryKey)}</p>

        <ul className={styles.tags}>
          {project.technologies.map((technology) => (
            <li className={styles.tag} key={technology}>
              {technology}
            </li>
          ))}
        </ul>

        {project.roleKey ? (
          <p className={styles.role}>
            <span className={styles.roleLabel}>{t('project.role.label')}</span> {t(project.roleKey)}
          </p>
        ) : null}

        <div className={styles.actions}>
          <Button onClick={onOpen}>{t('action.viewDetails')}</Button>
          {demo ? (
            <Button
              href={demo.url}
              variant="secondary"
              target={demo.external ? '_blank' : undefined}
              rel={demo.external ? 'noopener noreferrer' : undefined}
              aria-label={t(demo.ariaLabelKey) ?? undefined}
            >
              {t('action.viewProject')}
            </Button>
          ) : null}
          {source ? (
            <Button
              href={source.url}
              variant="ghost"
              target={source.external ? '_blank' : undefined}
              rel={source.external ? 'noopener noreferrer' : undefined}
              aria-label={t(source.ariaLabelKey) ?? undefined}
            >
              {t('action.viewSource')}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
