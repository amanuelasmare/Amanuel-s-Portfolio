import Section from '../components/Section';
import { skillCategories } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './Skills.module.css';

export default function Skills() {
  const { t } = useTranslation();

  if (skillCategories.length === 0) {
    return null;
  }

  return (
    <Section
      id="skills"
      eyebrow={t('section.skills.eyebrow') ?? ''}
      title={t('section.skills.title') ?? ''}
      wide
    >
      <div className={styles.matrix}>
        {skillCategories.map((category) => (
          <article className={styles.category} key={category.id}>
            <h3 className={styles.categoryTitle}>{t(category.titleKey)}</h3>
            <ul className={styles.skills}>
              {category.skills.map((skill) => {
                const learning = skill.status === 'learning';

                return (
                  <li
                    className={[styles.skill, learning ? styles.learning : styles.current].filter(Boolean).join(' ')}
                    key={skill.id}
                  >
                    <span className={styles.name}>{skill.name}</span>
                    <span className={styles.status}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        {learning ? (
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        ) : (
                          <path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
                        )}
                      </svg>
                      {t(learning ? 'skills.label.learning' : 'skills.label.current')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
