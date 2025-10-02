'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.about.title}</h1>
      <p>{t.about.description}</p>
    </div>
  );
}
