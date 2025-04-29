
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getLanguageFromUrl, translatePath, useLanguageStore } from '@/services/languageService';

// Import translations
import translationsEN from '@/i18n/translations/en.json';
import translationsES from '@/i18n/translations/es.json';

const translations = {
  en: translationsEN,
  es: translationsES,
};

type TranslationsType = typeof translationsEN;

interface TranslationContextType {
  t: (key: string) => string;
  currentLanguage: string;
  changeLanguage: (languageCode: string) => void;
}

const TranslationContext = createContext<TranslationContextType | null>(null);

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentLanguage, setLanguage, languages } = useLanguageStore();
  
  useEffect(() => {
    const langFromUrl = getLanguageFromUrl(location.pathname);
    if (langFromUrl !== currentLanguage.code) {
      const newLang = languages.find(lang => lang.code === langFromUrl) || currentLanguage;
      setLanguage(newLang);
    }
  }, [location.pathname]);

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[currentLanguage.code as keyof typeof translations];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Fallback to Spanish if key doesn't exist in current language
        value = translations.es;
        for (const fallbackK of keys) {
          if (value && typeof value === 'object' && fallbackK in value) {
            value = value[fallbackK];
          } else {
            return key; // Return key if not found in fallback language
          }
        }
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  const changeLanguage = (languageCode: string) => {
    const newLang = languages.find(lang => lang.code === languageCode);
    if (newLang) {
      setLanguage(newLang);
      
      // Update URL to reflect language change
      const newPath = translatePath(location.pathname, languageCode);
      navigate(newPath);
    }
  };

  return (
    <TranslationContext.Provider value={{ t, currentLanguage: currentLanguage.code, changeLanguage }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
