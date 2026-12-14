import { projects } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './ProjectArchive.module.css';

export default function ProjectArchive() {
  const { t } = useTranslation();

  // The archive is only useful once there are additional entries to scan.
  if (projects.length < 2) {
    return null;
  }

  const hasYear = projects.some((project) => typeof project.year === 'number');
  const hasOrganisation = projects.some((project) => Boolean(project.organisation));
  const hasLink = projects.some((project) => project.links && project.links.length > 0);

  return (
    <div className={styles.archive}>
      <h3 className={styles.title}>{t('archive.title')}</h3>
      <div
        className={styles.scroll}
        role="region"
        aria-label={t('archive.title') ?? undefined}
        tabIndex={0}
      >
        <table className={styles.table}>
          <caption className={styles.caption}>{t('archive.caption')}</caption>
          <thead>
            <tr>
              {hasYear ? <th scope="col">{t('archive.year')}</th> : null}
              <th scope="col">{t('archive.project')}</th>
              <th scope="col">{t('archive.status')}</th>
              {hasOrganisation ? <th scope="col">{t('archive.organisation')}</th> : null}
              <th scope="col">{t('archive.stack')}</th>
              {hasLink ? <th scope="col">{t('archive.link')}</th> : null}
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => {
              const link = project.links?.find((item) => item.external) ?? project.links?.[0];
              return (
                <tr key={project.id}>
                  {hasYear ? <td>{project.year ?? ''}</td> : null}
                  <th scope="row">{t(project.nameKey)}</th>
                  <td>{t(project.statusKey)}</td>
                  {hasOrganisation ? <td>{project.organisation ?? ''}</td> : null}
                  <td>{project.technologies.join(', ')}</td>
                  {hasLink ? (
                    <td>
                      {link ? (
                        <a
                          href={link.url}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                        >
                          {t('archive.open')}
                        </a>
                      ) : (
                        ''
                      )}
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
