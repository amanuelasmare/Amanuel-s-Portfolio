import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'small' | 'medium';

type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export type ButtonProps =
  | (SharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & { href: string })
  | (SharedProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps | 'href'> & { href?: undefined });

function withoutPresentationProps<T extends object>(props: T): Record<string, unknown> {
  const rest = { ...props } as Record<string, unknown>;
  delete rest.variant;
  delete rest.size;
  delete rest.className;
  delete rest.children;
  return rest;
}

export default function Button(props: ButtonProps) {
  const { children, className } = props;
  const classes = [styles.button, styles[props.variant ?? 'primary'], styles[props.size ?? 'medium'], className]
    .filter(Boolean)
    .join(' ');

  if (props.href !== undefined) {
    const anchorProps = withoutPresentationProps(props) as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = withoutPresentationProps(props);
  delete buttonProps.href;

  return (
    <button type="button" className={classes} {...(buttonProps as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
