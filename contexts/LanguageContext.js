'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { i18n } from '@/lib/i18n-config';
import { ro } from '@/translations/ro';
import { en } from '@/translations/en';

const translations = { ro, en };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(i18n.defaultLocale);

  useEffect(() => {
    const savedLocale = localStorage.getItem('locale');
    if (savedLocale && i18n.locales.includes(savedLocale)) {
      setLocale(savedLocale);
    }
  }, []);

  const changeLocale = (newLocale) => {
    if (i18n.locales.includes(newLocale)) {
      setLocale(newLocale);
      localStorage.setItem('locale', newLocale);
    }
  };

  const t = translations[locale];

  return (
    <LanguageContext.Provider value={{ locale, changeLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
