
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

// Definimos los tipos de idioma disponibles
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

type LangContextType = {
  currentLanguage: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languages: Language[]; // Add languages to the context type
};

const defaultContext: LangContextType = {
  currentLanguage: languages[0],
  changeLanguage: () => {},
  t: (key: string) => key,
  languages: languages, // Add to default context
};

const LangContext = createContext<LangContextType>(defaultContext);

// Hook personalizado para usar el contexto de idioma
export const useLanguage = () => useContext(LangContext);

// Proveedor del contexto de idioma
export const LangProvider = ({ children }: { children: ReactNode }) => {
  // Estado para almacenar el idioma actual
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    // Intentar recuperar idioma de localStorage
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
      try {
        const parsed = JSON.parse(savedLang);
        const found = languages.find(l => l.code === parsed.code);
        if (found) return found;
      } catch (e) {
        console.error('Error parsing saved language:', e);
      }
    }
    
    // Intentar detectar idioma del navegador
    try {
      const browserLang = navigator.language.split('-')[0];
      const found = languages.find(l => l.code === browserLang);
      if (found) return found;
    } catch (e) {
      console.error('Error detecting browser language:', e);
    }
    
    // Valor por defecto
    return languages[0];
  });

  // Función para cambiar el idioma
  const changeLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem('language', JSON.stringify(lang));
    
    // Actualizar atributo html lang
    document.documentElement.lang = lang.code;
    
    // Disparar un evento para que otros componentes se enteren del cambio
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: lang }));
  };

  // Al montar, asegurar que el atributo lang del HTML esté actualizado
  useEffect(() => {
    document.documentElement.lang = currentLanguage.code;
  }, []);

  // Función de traducción
  const t = (key: string): string => {
    try {
      const translations = require(`./translations/${currentLanguage.code}.json`);
      return translations[key] || key;
    } catch (error) {
      console.warn(`Translation file for ${currentLanguage.code} not found or key "${key}" missing`);
      return key;
    }
  };

  return (
    <LangContext.Provider value={{ 
      currentLanguage, 
      changeLanguage, 
      t,
      languages // Provide the languages array to the context
    }}>
      {children}
    </LangContext.Provider>
  );
};
