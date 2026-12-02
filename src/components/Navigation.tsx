import { useEffect, useRef, useState } from 'react';
import { certificates, education, experiences, profile, projects, skillCategories } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import { useTranslation, type Language } from '../i18n';
import { useRecruiterMode } from '../preferences';
import Container from './Container';
import styles from './Navigation.module.css';

const allItems = [
  { id: 'home', labelKey: 'nav.home' },
  { id: 'about', labelKey: 'nav.about' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'skills', labelKey: 'nav.skills' },
  { id: 'education', labelKey: 'nav.education' },
  { id: 'certificates', labelKey: 'nav.certificates' },
  { id: 'contact', labelKey: 'nav.contact' },
] as const;

const sectionPresence: Record<string, boolean> = {
  projects: projects.length > 0,
  experience: experiences.length > 0,
  skills: skillCategories.length > 0,
  education: education.length > 0,
  certificates: certificates.length > 0,
};

const items = allItems.filter((item) => !(item.id in sectionPresence) || sectionPresence[item.id]);
const sectionIds = items.map((item) => item.id);

export default function Navigation() {
  const { t, language, setLanguage } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { recruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  const changeLanguage = () => {
    const next: Language = language === 'en' ? 'am' : 'en';
    setLanguage(next);
  };

  return (
    <header ref={headerRef} className={styles.header}>
      <Container size="wide" className={styles.inner}>
        <a className={styles.brand} href="#home">
          {profile.name}
        </a>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span className={styles.srOnly}>{open ? t('nav.closeMenu') : t('nav.menu')}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>

        <nav
          id="primary-navigation"
          className={[styles.nav, open ? styles.navOpen : ''].filter(Boolean).join(' ')}
          aria-label={t('aria.mainNavigation') ?? undefined}
        >
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  className={[styles.link, active === item.id ? styles.active : ''].filter(Boolean).join(' ')}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {t(item.labelKey)}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.control}
              onClick={toggleRecruiterMode}
              aria-label={t('aria.toggleRecruiter') ?? undefined}
              aria-pressed={recruiterMode}
            >
              {t('label.recruiter')}
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={toggleTheme}
              aria-label={t(theme === 'dark' ? 'aria.switchTheme.light' : 'aria.switchTheme.dark') ?? undefined}
              title={t(theme === 'dark' ? 'aria.switchTheme.light' : 'aria.switchTheme.dark') ?? undefined}
            >
              {t(theme === 'dark' ? 'label.theme.light' : 'label.theme.dark')}
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={changeLanguage}
              aria-label={t(language === 'en' ? 'aria.switchLanguage.am' : 'aria.switchLanguage.en') ?? undefined}
              title={t(language === 'en' ? 'aria.switchLanguage.am' : 'aria.switchLanguage.en') ?? undefined}
            >
              {t(language === 'en' ? 'label.language.am' : 'label.language.en')}
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
}
