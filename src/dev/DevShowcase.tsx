import { useState } from 'react';
import Button from '../components/Button';
import Container from '../components/Container';
import IconLink from '../components/IconLink';
import Panel from '../components/Panel';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import Tag from '../components/Tag';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../i18n';
import styles from './DevShowcase.module.css';

function Gallery() {
  const { t } = useTranslation();
  const [clicks, setClicks] = useState(0);

  return (
    <div className={styles.stack}>
      <div className={styles.row}>
        <Button>{t('dev.button.primary')}</Button>
        <Button variant="secondary">{t('dev.button.secondary')}</Button>
        <Button variant="ghost">{t('dev.button.ghost')}</Button>
        <Button size="small">{t('dev.button.small')}</Button>
        <Button onClick={() => setClicks((count) => count + 1)}>
          {t('dev.button.clicks', { count: clicks })}
        </Button>
      </div>
      <div className={styles.row}>
        <Tag>{t('dev.tag.neutral')}</Tag>
        <Tag tone="accent">{t('dev.tag.accent')}</Tag>
        <Tag tone="cyan">{t('dev.tag.cyan')}</Tag>
        <Tag tone="gold">{t('dev.tag.gold')}</Tag>
      </div>
      <Panel title={t('dev.panel.title') ?? ''}>
        <p className={styles.mono}>{t('dev.panel.line1')}</p>
        <p className={styles.mono}>{t('dev.panel.line2')}</p>
      </Panel>
      <div className={styles.row}>
        <IconLink href="https://github.com/amanuelasmare" external>
          {t('link.github')}
        </IconLink>
        <IconLink href="https://www.linkedin.com/in/amanuel-asmare/" external>
          {t('link.linkedin')}
        </IconLink>
      </div>
    </div>
  );
}

export default function DevShowcase() {
  const { t } = useTranslation();
  const { theme, toggleTheme, followsSystem } = useTheme();
  const source = followsSystem ? t('dev.theme.system') : t('dev.theme.saved');

  return (
    <Container size="wide">
      <header className={styles.header}>
        <div>
          <p className={styles.devLabel}>{t('dev.previewOnly')}</p>
          <h1 className={styles.pageTitle}>{t('dev.pageTitle')}</h1>
        </div>
        <div className={styles.controls}>
          <p className={styles.mono}>
            {t('dev.theme.label')}: {theme} ({source})
          </p>
          <Button onClick={toggleTheme}>{t('action.toggleTheme')}</Button>
        </div>
      </header>

      <Section eyebrow={t('dev.gallery.eyebrow') ?? ''} title={t('dev.gallery.title') ?? ''} id="dev-showcase">
        <div className={styles.frames}>
          <div className={styles.frame} data-theme="dark">
            <p className={styles.frameLabel}>{t('dev.frame.dark')}</p>
            <Gallery />
          </div>
          <div className={styles.frame} data-theme="light">
            <p className={styles.frameLabel}>{t('dev.frame.light')}</p>
            <Gallery />
          </div>
        </div>
        <Reveal>
          <Panel title={t('dev.panel.title') ?? ''}>
            <p className={styles.mono}>{t('dev.reveal.note')}</p>
          </Panel>
        </Reveal>
      </Section>
    </Container>
  );
}
