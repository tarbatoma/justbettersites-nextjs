'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.contact.title}</h1>
      <p>{t.contact.description}</p>
    </div>
  );
}
