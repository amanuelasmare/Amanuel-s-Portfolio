import { useTranslation } from '../i18n';

export default function SkipLink() {
  const { t } = useTranslation();
  return (
    <a className="skip-link" href="#main-content">
      {t('nav.skipToContent')}
    </a>
  );
}
