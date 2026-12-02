import Button from '../components/Button';
import Container from '../components/Container';
import IconLink from '../components/IconLink';
import Panel from '../components/Panel';
import Portrait from '../components/Portrait';
import Tag from '../components/Tag';
import TerminalIdentity from '../components/TerminalIdentity';
import { profile, projects, skillCategories } from '../data/content';
import { useTranslation } from '../i18n';
import { useRecruiterMode } from '../preferences';
import styles from './Hero.module.css';

export default function Hero() {
  const { t, language } = useTranslation();
  const { recruiterMode } = useRecruiterMode();
  const roles = profile.roleKeys.map((key) => t(key)).filter(Boolean);
  const stackPanel = (
    <Panel title={t('hero.stack.title') ?? ''} className={styles.stack}>
      <div className={styles.tags}>
        {skillCategories[0]?.skills.map((skill) => (
          <Tag key={skill.id}>{skill.name}</Tag>
        ))}
      </div>
    </Panel>
  );

  return (
    <section id="home" className={styles.hero}>
      <Container size="wide" className={[styles.grid, recruiterMode ? styles.recruiterGrid : ''].filter(Boolean).join(' ')}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t('hero.kicker')}</p>
          <h1 className={styles.name}>{profile.name}</h1>
          <ul className={styles.roles}>
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <p className={styles.intro}>{t(profile.introKey)}</p>
          <p className={styles.location}>
            <span className={styles.locationLabel}>{t('hero.locationLabel')}</span> {t(profile.locationKey)}
          </p>
          <div className={styles.actions}>
            {projects.length > 0 ? <Button href="#projects">{t('hero.cta.projects')}</Button> : null}
            <Button href="#contact" variant="secondary">
              {t('hero.cta.contactMe')}
            </Button>
          </div>
          <div className={styles.links}>
            {profile.links.map((link) => (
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

          {recruiterMode ? <div className={styles.inlineStack}>{stackPanel}</div> : null}
        </div>

        {recruiterMode ? null : (
          <div className={styles.visual}>
            <svg
              className={styles.connections}
              viewBox="0 0 400 480"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path className={styles.connection} d="M8 80C120 80 100 220 392 220" />
              <path className={styles.connection} d="M8 400C140 400 120 300 392 300" />
              <circle className={styles.node} cx="8" cy="80" r="4" />
              <circle className={styles.node} cx="392" cy="220" r="4" />
            </svg>
            <div className={styles.portrait}>
              <Portrait />
            </div>
            <div className={styles.terminal}>
              <TerminalIdentity key={language} />
            </div>
            {stackPanel}
          </div>
        )}
      </Container>
    </section>
  );
}
