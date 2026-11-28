import type { ReactNode } from 'react';
import styles from './Panel.module.css';

type PanelProps = {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
};

export default function Panel({ title, meta, children, className }: PanelProps) {
  const classes = [styles.panel, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <div className={styles.titleBar}>
        <span className={styles.lights} aria-hidden="true">
          <span className={styles.light} />
          <span className={styles.light} />
          <span className={styles.light} />
        </span>
        <span className={styles.title}>{title}</span>
        {meta ? <span className={styles.meta}>{meta}</span> : null}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
