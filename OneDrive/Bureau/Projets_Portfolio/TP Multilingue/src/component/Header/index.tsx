import { useTranslation } from 'react-i18next';
import './Header.css';

export default function Header() {
  const { t } = useTranslation();

  return (
    <header>
      <h1>{t('title')}</h1>
      <p>{t('subtitle')}</p>
    </header>
  );
}