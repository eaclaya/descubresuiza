
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import esTranslations from '@/translations/es';
import enTranslations from '@/translations/en';
import deTranslations from '@/translations/de';
import frTranslations from '@/translations/fr';
import itTranslations from '@/translations/it';

export type Language = {
  code: string;
  name: string;
};

export const languages: Language[] = [
  { code: 'es', name: 'Español' }, 
  { code: 'en', name: 'English' }, 
  { code: 'de', name: 'Deutsch' }, 
  { code: 'fr', name: 'Français' }, 
  { code: 'it', name: 'Italiano' }
];

const translations: Record<string, Record<string, string>> = {
  es: esTranslations,
  en: enTranslations,
  de: deTranslations,
  fr: frTranslations,
  it: itTranslations
};

export type LangContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languages: Language[];
};

const defaultLanguage = { code: 'es', name: 'Español' };

const defaultContext: LangContextType = {
  language: defaultLanguage,
  setLanguage: () => {},
  t: (key: string) => key,
  languages: languages
};

const LangContext = createContext<LangContextType>(defaultContext);

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // Intentar recuperar el idioma guardado en localStorage
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
      try {
        const parsed = JSON.parse(savedLang);
        if (parsed && parsed.code) {
          return parsed;
        }
      } catch (e) {
        console.error('Error parsing saved language:', e);
      }
    }
    
    // Si no hay idioma guardado, intentar detectar el idioma del navegador
    const browserLang = navigator.language.split('-')[0];
    const detectedLang = languages.find(lang => lang.code === browserLang);
    
    return detectedLang || defaultLanguage;
  });

  useEffect(() => {
    // Guardar el idioma seleccionado en localStorage
    localStorage.setItem('language', JSON.stringify(language));
    
    // Establecer el atributo lang en el HTML para accesibilidad
    document.documentElement.lang = language.code;
    
    // Disparar un evento personalizado que podemos escuchar en otros componentes
    window.dispatchEvent(new CustomEvent('languageChange', { detail: language }));
  }, [language]);

  const t = (key: string): string => {
    const langTranslations = translations[language.code];
    if (!langTranslations) return key;
    
    return langTranslations[key] || key;
  };

  return (
    <LangContext.Provider value={{ language, setLanguage, t, languages }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLanguage = () => useContext(LangContext);
