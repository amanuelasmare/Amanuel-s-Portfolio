import Section from '../components/Section';
import { experiences } from '../data/content';
import type { Experience } from '../data/types';
import { useTranslation } from '../i18n';
import styles from './Experience.module.css';

function formatDates(experience: Experience, t: (key: string) => string | null): string | null {
  const start = experience.dates?.startKey ? t(experience.dates.startKey) : null;
  const endKey = experience.dates?.endKey;

  if (!start || !endKey || endKey === 'experience.date.present') {
    return start;
  }

  const end = t(endKey);
  return end ? `${start} — ${end}` : start;
}

export default function Experience() {
  const { t } = useTranslation();

  if (experiences.length === 0) {
    return null;
  }

  return (
    <Section
      id="experience"
      eyebrow={t('section.experience.eyebrow') ?? ''}
      title={t('section.experience.title') ?? ''}
      wide
    >
      <ol className={styles.timeline}>
        {experiences.map((experience) => {
          const volunteer = experience.kind === 'volunteer';
          const current = experience.dates?.endKey === 'experience.date.present';
          const dates = formatDates(experience, t);

          return (
            <li
              key={experience.id}
              className={[styles.item, volunteer ? styles.volunteer : '', current ? styles.current : '']
                .filter(Boolean)
                .join(' ')}
            >
              <span className={styles.marker} aria-hidden="true" />
              <article className={styles.entry}>
                <div className={styles.meta}>
                  <span className={styles.kind}>
                    {t(volunteer ? 'experience.kind.volunteer' : 'experience.kind.job')}
                  </span>
                  {dates ? <span className={styles.dates}>{dates}</span> : null}
                  {current ? (
                    <span className={styles.present}>
                      <span className={styles.presentDot} aria-hidden="true" />
                      {t('experience.date.present')}
                    </span>
                  ) : null}
                </div>

                <h3 className={styles.role}>{t(experience.roleKey)}</h3>
                <p className={styles.organisation}>{experience.organisation}</p>

                {experience.technologies && experience.technologies.length > 0 ? (
                  <div className={styles.tech}>
                    <p className={styles.label}>{t('experience.technologies.label')}</p>
                    <ul className={styles.techTags}>
                      {experience.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {experience.responsibilities.length > 0 ? (
                  <div className={styles.detail}>
                    <p className={styles.label}>{t('experience.responsibilities.label')}</p>
                    <ul className={styles.bullets}>
                      {experience.responsibilities.map((key) => (
                        <li key={key}>{t(key)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {experience.achievements && experience.achievements.length > 0 ? (
                  <div className={styles.detail}>
                    <p className={styles.label}>{t('experience.achievements.label')}</p>
                    <ul className={styles.bullets}>
                      {experience.achievements.map((key) => (
                        <li key={key}>{t(key)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
