'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { getDictionary, getDirection, type Locale, type Dictionary } from '@/i18n';

interface LanguageContextValue {
  locale: Locale;
  dict: Dictionary;
  dir: 'ltr' | 'rtl';
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  dict: getDictionary('en'),
  dir: 'ltr',
  toggleLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('portfolio-locale') as Locale | null;
    if (saved && (saved === 'en' || saved === 'ar')) {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    const dir = getDirection(locale);
    root.setAttribute('lang', locale);
    root.setAttribute('dir', dir);
    localStorage.setItem('portfolio-locale', locale);
  }, [locale, mounted]);

  const toggleLanguage = () => {
    setLocale((l) => (l === 'en' ? 'ar' : 'en'));
  };

  const dict = getDictionary(locale);
  const dir = getDirection(locale);

  return (
    <LanguageContext.Provider value={{ locale, dict, dir, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
