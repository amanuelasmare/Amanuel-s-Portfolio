import type { ReactNode } from 'react';
import styles from './IconLink.module.css';

type IconLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
};

export default function IconLink({ href, children, external = false, ariaLabel, className }: IconLinkProps) {
  const classes = [styles.link, className].filter(Boolean).join(' ');

  return (
    <a
      className={classes}
      href={href}
      aria-label={ariaLabel}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span>{children}</span>
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
