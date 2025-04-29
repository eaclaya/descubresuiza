import { create } from 'zustand';

// Define types
export interface Language {
  code: string;
  name: string;
}

interface LanguageStore {
  languages: Language[];
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
}

// Language detection utilities
export function getLanguageFromUrl(pathname: string): string {
  const pathParts = pathname.split('/').filter(Boolean);
  if (pathParts.length > 0 && ['en', 'es', 'de', 'fr'].includes(pathParts[0])) {
    return pathParts[0];
  }
  return 'es'; // Default language
}

export function translatePath(currentPath: string, newLangCode: string): string {
  const currentLangCode = getLanguageFromUrl(currentPath);
  
  // If current path already has a language code
  if (['en', 'es', 'de', 'fr'].includes(currentLangCode)) {
    const pathWithoutLang = currentPath.substring(currentLangCode.length + 1) || '/';
    
    // If switching to default language (Spanish), remove the language code
    if (newLangCode === 'es') {
      return pathWithoutLang;
    }
    
    // Otherwise, replace the language code
    return `/${newLangCode}${pathWithoutLang === '/' ? '' : pathWithoutLang}`;
  }
  
  // If current path doesn't have a language code (it's already Spanish)
  if (newLangCode === 'es') {
    return currentPath;
  }
  
  // Add the language code
  return `/${newLangCode}${currentPath === '/' ? '' : currentPath}`;
}

// Create zustand store
export const useLanguageStore = create<LanguageStore>((set) => ({
  languages: [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
  ],
  currentLanguage: { code: 'es', name: 'Español' },
  setLanguage: (language) => set({ currentLanguage: language }),
}));
