
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import translations from '@/translations';

export type Language = {
  code: string;
  name: string;
  urlPrefix: string;
};

export const languages: Language[] = [
  { code: 'es', name: 'Español', urlPrefix: '' },
  { code: 'en', name: 'English', urlPrefix: 'en' },
  { code: 'it', name: 'Italiano', urlPrefix: 'it' },
  { code: 'fr', name: 'Français', urlPrefix: 'fr' },
  { code: 'ch', name: 'Deutsch', urlPrefix: 'ch' }
];

// Define a common type for all translation objects
export type TranslationType = {
  [key: string]: TranslationType | string;
}

type LanguageContextType = {
  currentLanguage: Language;
  changeLanguage: (lang: Language) => void;
  getLocalizedPath: (path: string) => string;
  languages: Language[];
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Helper to extract language from URL path
export const getLanguageFromPath = (path: string): Language => {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.substring(1) : path;
  const firstSegment = cleanPath.split('/')[0];
  
  const foundLanguage = languages.find(lang => lang.urlPrefix === firstSegment);
  return foundLanguage || languages[0]; // Default to Spanish if not found
};

// Helper to extract the path without language prefix
export const getPathWithoutLanguage = (path: string): string => {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.substring(1) : path;
  const segments = cleanPath.split('/');
  
  // Check if first segment is a language prefix
  const firstSegment = segments[0];
  const isLanguagePrefix = languages.some(lang => lang.urlPrefix === firstSegment && lang.urlPrefix !== '');
  
  if (isLanguagePrefix) {
    // Remove language prefix and return path
    return '/' + segments.slice(1).join('/');
  }
  
  // If no language prefix, return original path
  return '/' + cleanPath;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Initialize language from URL or localStorage
  const getInitialLanguage = (): Language => {
    // First check URL
    const langFromUrl = getLanguageFromPath(location.pathname);
    if (langFromUrl.urlPrefix !== '') {
      return langFromUrl;
    }
    
    // Then check localStorage
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      const lang = languages.find(l => l.code === savedLanguage);
      if (lang) return lang;
    }
    
    // Default to Spanish
    return languages[0];
  };

  const [currentLanguage, setCurrentLanguage] = useState<Language>(getInitialLanguage);

  // Update language when URL changes
  useEffect(() => {
    const langFromUrl = getLanguageFromPath(location.pathname);
    if (langFromUrl.code !== currentLanguage.code) {
      setCurrentLanguage(langFromUrl);
    }
  }, [location.pathname]);

  // Helper to convert current path to path with language prefix
  const getLocalizedPath = (path: string): string => {
    // First remove any existing language prefix
    const pathWithoutLang = getPathWithoutLanguage(path);
    
    // Then add the current language prefix
    if (currentLanguage.urlPrefix) {
      return `/${currentLanguage.urlPrefix}${pathWithoutLang}`;
    }
    
    return pathWithoutLang;
  };

  // Translation function
  const t = (key: string): string => {
    const keys = key.split('.');
    
    // Get translations for current language or default to Spanish
    const currentLangCode = currentLanguage.code as keyof typeof translations;
    const translationsObj = translations[currentLangCode] || translations.es;
    
    // Navigate through nested keys
    let result: any = translationsObj;
    
    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        // Key not found, fallback to Spanish
        let fallback: any = translations.es;
        for (const fbKey of keys) {
          if (fallback && typeof fallback === 'object' && fbKey in fallback) {
            fallback = fallback[fbKey];
          } else {
            console.warn(`Translation key not found: ${key}`);
            return key; // Return key if not found in fallback
          }
        }
        return typeof fallback === 'string' ? fallback : key;
      }
    }
    
    return typeof result === 'string' ? result : key;
  };

  const changeLanguage = (newLanguage: Language) => {
    if (newLanguage.code === currentLanguage.code) return;

    // Save to localStorage
    localStorage.setItem('selectedLanguage', newLanguage.code);
    setCurrentLanguage(newLanguage);
    
    // Update URL to include language prefix
    const pathWithoutLang = getPathWithoutLanguage(location.pathname);
    const newPath = newLanguage.urlPrefix 
      ? `/${newLanguage.urlPrefix}${pathWithoutLang}` 
      : pathWithoutLang;
    
    // Navigate to new localized path with a page reload to ensure all translations are applied
    // This is a more reliable method for ensuring all components re-render with new translations
    window.location.href = window.location.origin + newPath;
    
    // Still dispatch the event for components that might be listening
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: newLanguage }));
  };

  return (
    <LanguageContext.Provider value={{ 
      currentLanguage, 
      changeLanguage,
      getLocalizedPath,
      languages,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
};
