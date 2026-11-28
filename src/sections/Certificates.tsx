import Button from '../components/Button';
import Section from '../components/Section';
import { certificates } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './Certificates.module.css';

export default function Certificates() {
  const { t } = useTranslation();

  if (certificates.length === 0) {
    return null;
  }

  return (
    <Section
      id="certificates"
      eyebrow={t('section.certificates.eyebrow') ?? ''}
      title={t('section.certificates.title') ?? ''}
      wide
    >
      <div className={styles.grid}>
        {certificates.map((certificate) => {
          const name = t(certificate.nameKey) ?? '';

          return (
            <article className={styles.card} key={certificate.id}>
              <span className={styles.badge} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M6 3h12v18l-6-4-6 4V3Z" strokeLinejoin="round" />
                  <path d="M9 8h6M9 12h4" strokeLinecap="round" />
                </svg>
              </span>
              <h3 className={styles.name}>{name}</h3>
              <p className={styles.issuer}>
                <span className={styles.label}>{t('certificates.issuerLabel')}</span> {certificate.issuer}
              </p>
              {certificate.url ? (
                <Button
                  className={styles.verify}
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="small"
                  aria-label={t('certificate.verifyAria', { name }) ?? undefined}
                >
                  {t('certificate.verify')}
                </Button>
              ) : null}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
