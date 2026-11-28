import { useState } from 'react';
import Button from '../components/Button';
import Container from '../components/Container';
import IconLink from '../components/IconLink';
import Panel from '../components/Panel';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import Tag from '../components/Tag';
import { useTheme } from '../hooks/useTheme';
import styles from './DevShowcase.module.css';

function Gallery() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className={styles.stack}>
      <div className={styles.row}>
        <Button>Primary action</Button>
        <Button variant="secondary">Secondary action</Button>
        <Button variant="ghost">Ghost action</Button>
        <Button size="small">Small action</Button>
        <Button onClick={() => setClicks((count) => count + 1)}>Clicks: {clicks}</Button>
      </div>
      <div className={styles.row}>
        <Tag>Neutral</Tag>
        <Tag tone="accent">Accent</Tag>
        <Tag tone="cyan">Cyan</Tag>
        <Tag tone="gold">Gold</Tag>
      </div>
      <Panel title="session.log" meta="tty1">
        <p className={styles.mono}>$ identity ......... connected</p>
        <p className={styles.mono}>$ status ........... [OPTIMAL]</p>
      </Panel>
      <div className={styles.row}>
        <IconLink href="https://github.com/amanuelasmare" external>
          GitHub
        </IconLink>
        <IconLink href="https://www.linkedin.com/in/amanuel-asmare/" external>
          LinkedIn
        </IconLink>
      </div>
    </div>
  );
}

export default function DevShowcase() {
  const { theme, toggleTheme, followsSystem } = useTheme();

  return (
    <Container size="wide">
      <header className={styles.header}>
        <div>
          <p className={styles.devLabel}>Development preview only</p>
          <h1 className={styles.pageTitle}>Design system</h1>
        </div>
        <div className={styles.controls}>
          <p className={styles.mono}>
            theme: {theme} {followsSystem ? '(system)' : '(saved)'}
          </p>
          <Button onClick={toggleTheme}>Toggle theme</Button>
        </div>
      </header>

      <Section eyebrow="Dev / Components" title="Component gallery" id="dev-showcase">
        <div className={styles.frames}>
          <div className={styles.frame} data-theme="dark">
            <p className={styles.frameLabel}>Dark theme</p>
            <Gallery />
          </div>
          <div className={styles.frame} data-theme="light">
            <p className={styles.frameLabel}>Light theme</p>
            <Gallery />
          </div>
        </div>
        <Reveal>
          <Panel title="reveal.check" meta="intersection observer">
            <p className={styles.mono}>Scroll-reveal wrapper collapses to visible when reduced motion is preferred.</p>
          </Panel>
        </Reveal>
      </Section>
    </Container>
  );
}
