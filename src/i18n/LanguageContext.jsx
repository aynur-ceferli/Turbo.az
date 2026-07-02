import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getTranslation, translations } from './translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    if (typeof window === 'undefined') return 'az';
    return window.localStorage.getItem('locale') || window.localStorage.getItem('turboLanguage') || 'az';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('locale', locale);
      window.localStorage.setItem('turboLanguage', locale);
    }
  }, [locale]);

  const value = useMemo(() => ({
    locale,
    setLocale,
    t: (key) => getTranslation(key, locale),
    translations: translations[locale],
  }), [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
