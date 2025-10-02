'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.home.title}</h1>
      <p>{t.home.description}</p>
    </div>
  );
}
