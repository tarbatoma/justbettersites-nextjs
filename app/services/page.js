'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.services.title}</h1>
      <p>{t.services.description}</p>
    </div>
  );
}
