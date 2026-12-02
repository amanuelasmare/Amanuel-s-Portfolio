import type { ReactNode } from 'react';
import styles from './Reveal.module.css';

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Reveals content with a scroll-driven animation where supported.
 * Content is visible by default, so it never depends on JavaScript to appear.
 */
export default function Reveal({ children, className }: RevealProps) {
  return <div className={[styles.reveal, className].filter(Boolean).join(' ')}>{children}</div>;
}
