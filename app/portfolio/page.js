'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Portfolio() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.portfolio.title}</h1>
      <p>{t.portfolio.description}</p>
    </div>
  );
}
