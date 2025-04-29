import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SupportedLanguages, defaultLanguage, pathTranslations } from '../utils/i18n/translations';

export const useLanguage = () => {
  // Get language from localStorage or default to 'es'
  const getInitialLanguage = (): SupportedLanguages => {
    const savedLang = localStorage.getItem('language') as SupportedLanguages;
    return savedLang && ['es', 'en', 'de', 'fr'].includes(savedLang) ? savedLang : defaultLanguage;
  };

  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguages>(getInitialLanguage());
  const location = useLocation();
  const navigate = useNavigate();

  // Detect language from URL on initial load
  useEffect(() => {
    const detectLanguageFromURL = () => {
      const path = location.pathname;
      
      // Check if URL starts with a language code
      if (path.startsWith('/en/') || path === '/en') {
        setCurrentLanguage('en');
      } else if (path.startsWith('/de/') || path === '/de') {
        setCurrentLanguage('de');
      } else if (path.startsWith('/fr/') || path === '/fr') {
        setCurrentLanguage('fr');
      } else {
        // Default to Spanish for paths without language prefix
        setCurrentLanguage('es');
      }
    };

    detectLanguageFromURL();
  }, [location.pathname]);

  // Save language preference to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('language', currentLanguage);
  }, [currentLanguage]);

  // Function to change language and update URL
  const changeLanguage = (newLang: SupportedLanguages) => {
    if (newLang === currentLanguage) return;

    // Get current path
    let currentPath = location.pathname;
    
    // Remove any existing language prefix
    if (currentPath.startsWith('/en/')) {
      currentPath = currentPath.replace('/en/', '/');
    } else if (currentPath === '/en') {
      currentPath = '/';
    } else if (currentPath.startsWith('/de/')) {
      currentPath = currentPath.replace('/de/', '/');
    } else if (currentPath === '/de') {
      currentPath = '/';
    } else if (currentPath.startsWith('/fr/')) {
      currentPath = currentPath.replace('/fr/', '/');
    } else if (currentPath === '/fr') {
      currentPath = '/';
    }

    // Find the equivalent path in the target language
    let targetPath = currentPath;

    // Try to find a direct translation for this path
    const sourceLangPaths = pathTranslations[currentLanguage];
    if (sourceLangPaths) {
      // Find the key that matches our current path
      const pathKey = Object.keys(sourceLangPaths).find(key => 
        sourceLangPaths[key as keyof typeof sourceLangPaths] === currentPath
      );
      
      if (pathKey) {
        // Get the translated path
        const targetLangPaths = pathTranslations[newLang];
        if (targetLangPaths) {
          targetPath = targetLangPaths[pathKey as keyof typeof targetLangPaths] || currentPath;
        }
      }
    }

    // If not found in direct translations, add language prefix
    if (targetPath === currentPath) {
      if (newLang === 'es') {
        // For Spanish (default), keep the path as is
        targetPath = currentPath;
      } else {
        // For other languages, add the prefix
        targetPath = `/${newLang}${currentPath === '/' ? '' : currentPath}`;
      }
    }

    // Update the language state
    setCurrentLanguage(newLang);
    
    // Navigate to the new URL
    navigate(targetPath);
  };

  // Function to get the current path in a specific language
  const getPathInLanguage = (lang: SupportedLanguages) => {
    let currentPath = location.pathname;
    
    // Remove any existing language prefix
    if (currentPath.startsWith('/en/')) {
      currentPath = currentPath.replace('/en/', '/');
    } else if (currentPath === '/en') {
      currentPath = '/';
    } else if (currentPath.startsWith('/de/')) {
      currentPath = currentPath.replace('/de/', '/');
    } else if (currentPath === '/de') {
      currentPath = '/';
    } else if (currentPath.startsWith('/fr/')) {
      currentPath = currentPath.replace('/fr/', '/');
    } else if (currentPath === '/fr') {
      currentPath = '/';
    }

    // Try to find a direct translation for this path
    const sourceLangPaths = pathTranslations[currentLanguage];
    if (sourceLangPaths) {
      // Find the key that matches our current path
      const pathKey = Object.keys(sourceLangPaths).find(key => 
        sourceLangPaths[key as keyof typeof sourceLangPaths] === currentPath
      );
      
      if (pathKey) {
        // Get the translated path
        const targetLangPaths = pathTranslations[lang];
        if (targetLangPaths) {
          return targetLangPaths[pathKey as keyof typeof targetLangPaths] || currentPath;
        }
      }
    }

    // If not found in direct translations, add language prefix
    if (lang === 'es') {
      return currentPath;
    } else {
      return `/${lang}${currentPath === '/' ? '' : currentPath}`;
    }
  };

  return {
    currentLanguage,
    changeLanguage,
    getPathInLanguage
  };
};

export default useLanguage;
