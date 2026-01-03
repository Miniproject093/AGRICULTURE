import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, languageNames } from '@/data/translations';
import { loadTeluguVillagesFromCSV } from '@/data/villagesTeluguLoader';

// Type for supported languages: English and Telugu
export type Language = 'en' | 'te';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, defaultValue?: string) => string;
  availableLanguages: Language[];
  languageNames: Record<Language, string>;
  isTeluguDataLoading: boolean;
  isTeluguDataLoaded: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Load from localStorage or default to Telugu ('te')
    const saved = localStorage.getItem('appLanguage') as Language;
    return (saved === 'en' || saved === 'te') ? saved : 'te';
  });

  useEffect(() => {
    localStorage.setItem('appLanguage', language);
    // Set document language for accessibility
    document.documentElement.lang = language;
  }, [language]);

  // Telugu data loading state
  const [isTeluguDataLoading, setIsTeluguDataLoading] = useState(false);
  const [isTeluguDataLoaded, setIsTeluguDataLoaded] = useState(false);

  // Prefetch Telugu villages CSV at app mount so data is available instantly
  useEffect(() => {
    let cancelled = false;
    const prefetch = async () => {
      setIsTeluguDataLoading(true);
      try {
        await loadTeluguVillagesFromCSV();
        if (!cancelled) setIsTeluguDataLoaded(true);
      } catch (err) {
        // ignore failures — loader already logs warnings
      } finally {
        if (!cancelled) setIsTeluguDataLoading(false);
      }
    };
    prefetch();
    return () => { cancelled = true; };
  }, []);

  // If user switches to Telugu and prefetch hasn't completed, ensure we load
  useEffect(() => {
    if (language === 'te' && !isTeluguDataLoaded && !isTeluguDataLoading) {
      setIsTeluguDataLoading(true);
      loadTeluguVillagesFromCSV()
        .catch(() => {})
        .finally(() => {
          setIsTeluguDataLoading(false);
          setIsTeluguDataLoaded(true);
        });
    }
  }, [language, isTeluguDataLoaded, isTeluguDataLoading]);

  // Function to switch language instantly without page reload
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  // Translation function: takes a key and returns translated text
  // If key not found, returns defaultValue or the key itself
  const t = (key: string, defaultValue?: string): string => {
    const value = translations[language]?.[key];
    return value || defaultValue || key;
  };

  // Only English and Telugu are available
  const availableLanguages: Language[] = ['en', 'te'];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        availableLanguages,
        languageNames,
        isTeluguDataLoading,
        isTeluguDataLoaded,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context in any component
// Usage: const { language, t } = useLanguage();
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
