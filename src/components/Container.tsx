import type { ReactNode } from 'react';
import styles from './Container.module.css';

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: 'narrow' | 'default' | 'wide';
};

export default function Container({ children, className, size = 'default' }: ContainerProps) {
  const classes = [styles.container, styles[size], className].filter(Boolean).join(' ');
  return <div className={classes}>{children}</div>;
}
