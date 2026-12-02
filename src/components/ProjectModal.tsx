import { useEffect, useId, useRef, type MouseEvent } from 'react';
import type { Project } from '../data/types';
import { useTranslation } from '../i18n';
import Button from './Button';
import IconLink from './IconLink';
import styles from './ProjectModal.module.css';

interface ProjectModalProps {
  project: Project;
  open: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const status = t(project.statusKey);
  const role = project.roleKey ? t(project.roleKey) : null;
  const summary = t(project.summaryKey);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open) {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
      openerRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      onClose={onClose}
    >
      <div className={styles.sheet}>
        <header className={styles.header}>
          <div className={styles.headingGroup}>
            <p className={styles.eyebrow}>{t('project.caseStudy')}</p>
            <h2 id={titleId} className={styles.title}>
              {t(project.nameKey)}
            </h2>
            {status ? (
              <span className={styles.statusBadge}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
                  <path
                    d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"
                    strokeLinecap="round"
                  />
                </svg>
                {status}
              </span>
            ) : null}
          </div>
          <Button onClick={onClose} variant="ghost" size="small" aria-label={t('action.close') ?? undefined}>
            <span className={styles.srOnly}>{t('action.close')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </Button>
        </header>

        <div className={styles.body}>
          <dl className={styles.facts}>
            <div>
              <dt>{t('project.status.label')}</dt>
              <dd>{status}</dd>
            </div>
            {role ? (
              <div>
                <dt>{t('project.role.label')}</dt>
                <dd>{role}</dd>
              </div>
            ) : null}
            {project.organisation ? (
              <div>
                <dt>{t('project.organisation.label')}</dt>
                <dd>{project.organisation}</dd>
              </div>
            ) : null}
          </dl>

          {summary ? (
            <section className={styles.block}>
              <h3 className={styles.blockTitle}>{t('project.overview.label')}</h3>
              <p>{summary}</p>
            </section>
          ) : null}

          <section className={styles.block}>
            <h3 className={styles.blockTitle}>{t('project.problem.label')}</h3>
            <p>{t(project.problemKey)}</p>
          </section>

          <section className={styles.block}>
            <h3 className={styles.blockTitle}>{t('project.solution.label')}</h3>
            <p>{t(project.solutionKey)}</p>
          </section>

          <section className={styles.block}>
            <h3 className={styles.blockTitle}>{t('project.technologies.label')}</h3>
            <ul className={styles.tags}>
              {project.technologies.map((technology) => (
                <li className={styles.tag} key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </section>

          {project.links?.length ? (
            <section className={styles.block}>
              <h3 className={styles.blockTitle}>{t('project.links.label')}</h3>
              <div className={styles.links}>
                {project.links.map((link) => (
                  <IconLink
                    key={link.id}
                    href={link.url}
                    external={link.external}
                    ariaLabel={t(link.ariaLabelKey) ?? undefined}
                  >
                    {t(link.labelKey)}
                  </IconLink>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
