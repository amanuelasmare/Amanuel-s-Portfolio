import { useId, type ReactNode } from 'react';
import styles from './Section.module.css';

type SectionProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
  id?: string;
  level?: 2 | 3;
  className?: string;
};

export default function Section({ eyebrow, title, children, id, level = 2, className }: SectionProps) {
  const headingId = useId();
  const Heading = level === 2 ? 'h2' : 'h3';
  const classes = [styles.section, className].filter(Boolean).join(' ');

  return (
    <section className={classes} id={id} aria-labelledby={headingId}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading id={headingId} className={styles.title}>
          {title}
        </Heading>
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
