import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useRecruiterMode } from '../preferences';
import styles from './Reveal.module.css';

type RevealProps = {
  children: ReactNode;
  className?: string;
};

function startsVisible(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))
  );
}

export default function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(startsVisible);
  const { recruiterMode } = useRecruiterMode();
  const shown = recruiterMode || visible;

  useEffect(() => {
    if (shown) {
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);

  const classes = [styles.reveal, shown ? styles.visible : '', className].filter(Boolean).join(' ');

  return (
    <div ref={ref} className={[classes, 'reveal'].filter(Boolean).join(' ')} data-visible={shown}>
      {children}
    </div>
  );
}
