import Panel from '../components/Panel';
import Section from '../components/Section';
import { useTranslation } from '../i18n';
import styles from './About.module.css';

const themes = [
  {
    titleKey: 'about.theme.computerScience.title',
    textKey: 'about.theme.computerScience.text',
    href: '#projects',
    linkKey: 'nav.projects',
  },
  {
    titleKey: 'about.theme.itTeaching.title',
    textKey: 'about.theme.itTeaching.text',
    href: '#experience',
    linkKey: 'nav.experience',
  },
  {
    titleKey: 'about.theme.networking.title',
    textKey: 'about.theme.networking.text',
    href: '#experience',
    linkKey: 'nav.experience',
  },
] as const;

export default function About() {
  const { t } = useTranslation();

  return (
    <Section
      id="about"
      eyebrow={t('section.about.eyebrow') ?? ''}
      title={t('section.about.title') ?? ''}
      wide
    >
      <div className={styles.grid}>
        <div className={styles.lead}>
          <p className={styles.intro}>{t('about.intro')}</p>
          <Panel title={t('about.panel.title') ?? ''} className={styles.panel}>
            <ul className={styles.jumpList}>
              {themes.map((theme) => (
                <li key={theme.titleKey}>
                  <a href={theme.href}>{t(theme.linkKey)}</a>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <ol className={styles.themes}>
          {themes.map((theme, index) => (
            <li className={styles.theme} key={theme.titleKey}>
              <span className={styles.index}>0{index + 1}</span>
              <div>
                <h3 className={styles.themeTitle}>{t(theme.titleKey)}</h3>
                <p className={styles.themeText}>{t(theme.textKey)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
