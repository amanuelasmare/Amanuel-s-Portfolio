import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../i18n';
import Button from './Button';

type CopyState = 'idle' | 'copied' | 'failed';

export default function CopyEmailButton({ email }: { email: string }) {
  const { t } = useTranslation();
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timer.current !== undefined) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }

    if (timer.current !== undefined) {
      window.clearTimeout(timer.current);
    }
    timer.current = window.setTimeout(() => setState('idle'), 2500);
  };

  const label =
    state === 'copied'
      ? t('contact.copied')
      : state === 'failed'
        ? t('contact.copyFailed')
        : t('contact.copyEmail');

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={() => {
        void handleCopy();
      }}
      aria-live="polite"
    >
      {label}
    </Button>
  );
}
