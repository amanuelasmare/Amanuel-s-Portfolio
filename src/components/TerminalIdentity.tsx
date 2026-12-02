import { useEffect, useState } from 'react';
import { profile, projects } from '../data/content';
import { useTranslation } from '../i18n';
import { useRecruiterMode } from '../preferences';
import Panel from './Panel';
import styles from './TerminalIdentity.module.css';

interface TerminalLine {
  command: string;
  value: string;
}

function TypedValue({ full, typed, showCursor }: { full: string; typed: string; showCursor: boolean }) {
  return (
    <span className={styles.valueCell}>
      <span className={styles.ghost} aria-hidden="true">
        {full}
      </span>
      <span className={styles.visible} aria-hidden="true">
        {typed}
        {showCursor ? <span className={styles.cursor} /> : null}
      </span>
      <span className={styles.srOnly}>{full}</span>
    </span>
  );
}

export default function TerminalIdentity() {
  const { t } = useTranslation();
  const { recruiterMode } = useRecruiterMode();
  const lines: TerminalLine[] = [
    { command: t('hero.terminal.whoami') ?? '', value: profile.name },
    {
      command: t('hero.terminal.role') ?? '',
      value: profile.roleKeys.map((key) => t(key)).filter(Boolean).join(' · '),
    },
    { command: t('hero.terminal.location') ?? '', value: t('profile.location') ?? '' },
    { command: t('hero.terminal.stack') ?? '', value: projects[0]?.technologies.join(', ') ?? '' },
  ];

  const total = lines.reduce((sum, line) => sum + line.value.length, 0);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [progress, setProgress] = useState(0);
  const staticOutput = reducedMotion || recruiterMode;
  const effectiveProgress = staticOutput ? total : progress;

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReducedMotion(query.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (staticOutput || total === 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setProgress((current) => Math.min(current + 2, total));
    }, 36);
    return () => window.clearInterval(timer);
  }, [staticOutput, total]);

  let remaining = effectiveProgress;
  const typedValues = lines.map((line) => {
    const count = Math.max(0, Math.min(line.value.length, remaining));
    remaining -= line.value.length;
    return line.value.slice(0, count);
  });

  return (
    <Panel title={t('hero.visual.title') ?? ''} className={styles.panel}>
      <div className={styles.lines}>
        {lines.map((line, index) => (
          <p className={styles.line} key={line.command}>
            <span className={styles.command}>{line.command}</span>
            <TypedValue full={line.value} typed={typedValues[index] ?? ''} showCursor={!staticOutput} />
          </p>
        ))}
      </div>
    </Panel>
  );
}
