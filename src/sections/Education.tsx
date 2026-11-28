import Section from '../components/Section';
import { education } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './Education.module.css';

export default function Education() {
  const { t } = useTranslation();

  if (education.length === 0) {
    return null;
  }

  return (
    <Section
      id="education"
      eyebrow={t('section.education.eyebrow') ?? ''}
      title={t('section.education.title') ?? ''}
      wide
    >
      <div className={styles.records}>
        {education.map((item) => (
          <article className={styles.record} key={item.id}>
            <span className={styles.marker} aria-hidden="true" />
            <div className={styles.content}>
              <h3 className={styles.degree}>{t(item.degreeKey)}</h3>
              <p className={styles.institution}>{item.institution}</p>
              {item.graduationKey ? <p className={styles.date}>{t(item.graduationKey)}</p> : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
