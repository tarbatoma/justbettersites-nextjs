'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Blog() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.blog.title}</h1>
      <p>{t.blog.description}</p>
    </div>
  );
}
