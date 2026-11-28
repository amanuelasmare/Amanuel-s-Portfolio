import Container from './Container';
import { profile } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container size="wide" className={styles.inner}>
        <p className={styles.identity}>
          {profile.name} <span aria-hidden="true">·</span> {year}
        </p>
        <nav aria-label={t('aria.footerNavigation') ?? undefined}>
          <ul className={styles.links}>
            {profile.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-label={t(link.ariaLabelKey) ?? undefined}
                >
                  {t(link.labelKey)}
                </a>
              </li>
            ))}
            <li>
              <a href="#home">{t('action.backToTop')}</a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
