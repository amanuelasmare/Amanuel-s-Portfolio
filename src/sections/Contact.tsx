import Button from '../components/Button';
import CopyEmailButton from '../components/CopyEmailButton';
import Section from '../components/Section';
import { profile } from '../data/content';
import { useTranslation } from '../i18n';
import styles from './Contact.module.css';

export default function Contact() {
  const { t } = useTranslation();
  const availability = profile.availabilityKey ? t(profile.availabilityKey) : null;

  return (
    <Section
      id="contact"
      eyebrow={t('section.contact.eyebrow') ?? ''}
      title={t('section.contact.title') ?? ''}
      wide
    >
      <div className={styles.grid}>
        <div className={styles.intro}>
          <p className={styles.description}>{t('contact.description')}</p>
          {availability ? <p className={styles.availability}>{availability}</p> : null}
          <p className={styles.location}>
            <span className={styles.label}>{t('contact.locationLabel')}</span> {t(profile.locationKey)}
          </p>
        </div>

        <div className={styles.actions}>
          {profile.links.map((link) => (
            <Button
              key={link.id}
              href={link.url}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              aria-label={t(link.ariaLabelKey) ?? undefined}
            >
              {t(link.labelKey)}
            </Button>
          ))}

          {profile.email ? (
            <>
              <Button
                href={`mailto:${profile.email}`}
                variant="secondary"
                aria-label={t('contact.emailAria', { email: profile.email }) ?? undefined}
              >
                {t('contact.email')}
              </Button>
              <CopyEmailButton email={profile.email} />
            </>
          ) : null}

          {profile.cvAvailable ? (
            <Button
              href="/cv.pdf"
              download="cv.pdf"
              variant="ghost"
              aria-label={t('contact.cvAria') ?? undefined}
            >
              {t('contact.cv')}
            </Button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
