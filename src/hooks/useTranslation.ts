/**
 * useTranslation Hook - Beginner-Friendly Translation Hook
 * 
 * This hook provides an easy way to access translations in any component.
 * 
 * Usage:
 * -----
 * const { t, language } = useTranslation();
 * 
 * // Get translated text using translation keys
 * <h1>{t('home.welcome')}</h1>  // Shows: "Welcome to AgriAssist" (EN) or "కృషి సహాయకుడుకు స్వాగతం" (TE)
 * 
 * // Use default value if key not found
 * <p>{t('some.key', 'Default Text')}</p>
 * 
 * // Access current language
 * console.log(language); // 'en' or 'te'
 * 
 * How it works:
 * 1. It calls the useLanguage hook from LanguageContext
 * 2. Returns the translation function (t) and current language
 * 3. When language changes, all components using this hook automatically re-render
 */

import { useLanguage } from '@/context/LanguageContext';

/**
 * Translation function and language state
 * @returns {Object} { t: function, language: string }
 */
export function useTranslation() {
  const { t, language } = useLanguage();

  return {
    t,
    language,
  };
}

// Alternative: Simple shorthand if you only need the t function
export function useT() {
  const { t } = useLanguage();
  return t;
}
