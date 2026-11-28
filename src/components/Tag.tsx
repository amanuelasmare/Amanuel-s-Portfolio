import type { ReactNode } from 'react';
import styles from './Tag.module.css';

type TagProps = {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'cyan' | 'gold';
  className?: string;
};

export default function Tag({ children, tone = 'neutral', className }: TagProps) {
  const classes = [styles.tag, styles[tone], className].filter(Boolean).join(' ');
  return <span className={classes}>{children}</span>;
}
