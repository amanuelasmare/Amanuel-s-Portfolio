import Button from '../components/Button';
import Container from '../components/Container';
import IconLink from '../components/IconLink';
import Panel from '../components/Panel';
import Portrait from '../components/Portrait';
import Tag from '../components/Tag';
import TerminalIdentity from '../components/TerminalIdentity';
import { education, experiences, profile, projects, skillCategories } from '../data/content';
import { useTranslation } from '../i18n';
import { useRecruiterMode } from '../preferences';
import styles from './Hero.module.css';

export default function Hero() {
  const { t, language } = useTranslation();
  const { recruiterMode } = useRecruiterMode();
  const roles = profile.roleKeys.map((key) => t(key)).filter(Boolean);
  const currentJob = experiences.find(
    (experience) => experience.kind === 'job' && experience.dates?.endKey === 'experience.date.present',
  );
  const currentRole = currentJob ? t(currentJob.roleKey) : null;
  const degree = education[0] ? t(education[0].degreeKey) : null;
  const featuredProject = projects[0] ? t(projects[0].nameKey) : null;
  const availability = profile.availabilityKey ? t(profile.availabilityKey) : null;
  const contactHref = profile.email ? `mailto:${profile.email}` : '#contact';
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
    <section id="home" className={styles.hero} tabIndex={-1}>
      <Container size="wide" className={[styles.grid, recruiterMode ? styles.recruiterGrid : ''].filter(Boolean).join(' ')}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t('hero.kicker')}</p>
          <h1 className={styles.name}>{profile.name}</h1>
          <ul className={styles.roles}>
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          {availability ? <p className={styles.availability}>{availability}</p> : null}
          <p className={styles.intro}>{t(profile.introKey)}</p>

          {currentRole || degree || featuredProject ? (
            <ul className={styles.proof}>
              {currentRole ? (
                <li>
                  <span className={styles.proofLabel}>{t('hero.proof.current')}</span>
                  <span>
                    {currentRole}
                    {currentJob ? <span className={styles.proofOrg}> · {currentJob.organisation}</span> : null}
                  </span>
                </li>
              ) : null}
              {degree ? (
                <li>
                  <span className={styles.proofLabel}>{t('hero.proof.education')}</span>
                  <span>
                    {degree}
                    {education[0] ? <span className={styles.proofOrg}> · {education[0].institution}</span> : null}
                  </span>
                </li>
              ) : null}
              {featuredProject ? (
                <li>
                  <span className={styles.proofLabel}>{t('hero.proof.project')}</span>
                  <a href="#projects">{featuredProject}</a>
                  {projects[0] ? (
                    <span className={styles.proofOrg}> · {t(projects[0].statusKey)}</span>
                  ) : null}
                </li>
              ) : null}
            </ul>
          ) : null}

          <p className={styles.location}>
            <span className={styles.locationLabel}>{t('hero.locationLabel')}</span> {t(profile.locationKey)}
          </p>
          <div className={styles.actions}>
            <Button href={contactHref}>{t('hero.cta.contactMe')}</Button>
            {projects.length > 0 ? (
              <Button href="#projects" variant="secondary">
                {t('hero.cta.projects')}
              </Button>
            ) : null}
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
