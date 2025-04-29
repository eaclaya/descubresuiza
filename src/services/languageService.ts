
import { create } from 'zustand';

type Language = {
  code: string;
  name: string;
};

type LanguageState = {
  currentLanguage: Language;
  languages: Language[];
  setLanguage: (language: Language) => void;
};

export const useLanguageStore = create<LanguageState>((set) => ({
  currentLanguage: { code: 'es', name: 'Español' },
  languages: [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' }
  ],
  setLanguage: (language) => set({ currentLanguage: language }),
}));

// Helper function to translate paths between languages
export const translatePath = (path: string, targetLang: string): string => {
  // Remove any existing language prefix
  let cleanPath = path.replace(/^\/([a-z]{2})\//, '/');
  
  // Path translations for Spanish to English and vice versa
  const pathTranslations: Record<string, Record<string, string>> = {
    'en': {
      '/contacto': '/contact',
      '/sobre-nosotros': '/about-us',
      '/servicios': '/services',
      '/experiencias': '/experiences',
      '/testimonio': '/testimonials',
      '/nuestro-equipo': '/our-team',
      '/faq': '/faq',
      '/politica-privacidad': '/privacy-policy',
      '/terminos-condiciones': '/terms-conditions',
      '/politica-cookies': '/cookies-policy',
    },
    'es': {
      '/contact': '/contacto',
      '/about-us': '/sobre-nosotros',
      '/services': '/servicios',
      '/experiences': '/experiencias',
      '/testimonials': '/testimonio',
      '/our-team': '/nuestro-equipo',
      '/faq': '/faq',
      '/privacy-policy': '/politica-privacidad',
      '/terms-conditions': '/terminos-condiciones',
      '/cookies-policy': '/politica-cookies',
    }
  };
  
  // Check if there's a translation for this path
  const translations = pathTranslations[targetLang] || {};
  
  // Replace path if translation exists
  for (const [originalPath, translatedPath] of Object.entries(translations)) {
    if (cleanPath.startsWith(originalPath)) {
      cleanPath = cleanPath.replace(originalPath, translatedPath);
      break;
    }
  }
  
  // Add language prefix for non-default language (assuming 'es' is default)
  return targetLang !== 'es' ? `/${targetLang}${cleanPath}` : cleanPath;
};

// Function to get the current language from URL
export const getLanguageFromUrl = (pathname: string): string => {
  const match = pathname.match(/^\/([a-z]{2})\//);
  return match ? match[1] : 'es'; // default to Spanish if no language code found
};

// Function to remove language prefix from URL
export const removeLanguagePrefix = (pathname: string): string => {
  return pathname.replace(/^\/[a-z]{2}\//, '/');
};
