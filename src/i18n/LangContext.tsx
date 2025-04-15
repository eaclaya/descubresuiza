
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Definimos los tipos de idioma disponibles
export type Language = {
  code: string;
  name: string;
  urlPrefix: string;
};

export const languages: Language[] = [
  { code: 'es', name: 'Español', urlPrefix: '' }, 
  { code: 'en', name: 'English', urlPrefix: 'en' }, 
  { code: 'de', name: 'Deutsch', urlPrefix: 'ch' }, 
  { code: 'fr', name: 'Français', urlPrefix: 'fr' }, 
  { code: 'it', name: 'Italiano', urlPrefix: 'it' }
];

type LangContextType = {
  currentLanguage: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languages: Language[];
};

const defaultContext: LangContextType = {
  currentLanguage: languages[0],
  changeLanguage: () => {},
  t: (key: string) => key,
  languages: languages,
};

const LangContext = createContext<LangContextType>(defaultContext);

// Hook personalizado para usar el contexto de idioma
export const useLanguage = () => useContext(LangContext);

// Función para determinar el idioma a partir de la URL actual
const getLanguageFromUrl = (pathname: string): Language => {
  // Extrae el primer segmento de la URL (después del primer /)
  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];
  
  // Busca el idioma correspondiente al segmento de URL
  const lang = languages.find(l => l.urlPrefix === firstSegment);
  return lang || languages[0]; // Si no se encuentra, devuelve el idioma predeterminado (español)
};

// Función para eliminar el prefijo de idioma de una URL
export const removeLanguagePrefix = (path: string): string => {
  for (const lang of languages) {
    if (lang.urlPrefix && path.startsWith(`/${lang.urlPrefix}`)) {
      return path.substring(`/${lang.urlPrefix}`.length) || '/';
    }
  }
  return path;
};

// Función para obtener la URL con el prefijo de idioma correcto
export const getLocalizedPath = (lang: Language, path: string): string => {
  // Primero eliminamos cualquier prefijo de idioma existente
  const cleanPath = removeLanguagePrefix(path);
  
  // Luego añadimos el prefijo del nuevo idioma si no es el predeterminado
  if (lang.urlPrefix) {
    return `/${lang.urlPrefix}${cleanPath === '/' ? '' : cleanPath}`;
  }
  
  return cleanPath;
};

// Proveedor del contexto de idioma
export const LangProvider = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Estado para almacenar el idioma actual
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    // Intentar detectar idioma de la URL actual
    const langFromUrl = getLanguageFromUrl(location.pathname);
    if (langFromUrl) return langFromUrl;
    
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
    
    // Valor por defecto (español)
    return languages[0];
  });

  // Efecto para cambiar la URL cuando cambia el idioma
  useEffect(() => {
    // Actualizar la URL para reflejar el idioma actual
    if (location.pathname) {
      const newPath = getLocalizedPath(currentLanguage, location.pathname);
      
      // Solo navegar si la ruta es diferente para evitar loops
      if (newPath !== location.pathname) {
        navigate(newPath, { replace: true });
      }
    }
  }, [currentLanguage, location.pathname]);

  // Efecto para detectar cambios en la URL y actualizar el idioma si es necesario
  useEffect(() => {
    const langFromUrl = getLanguageFromUrl(location.pathname);
    if (langFromUrl && langFromUrl.code !== currentLanguage.code) {
      setCurrentLanguage(langFromUrl);
      localStorage.setItem('language', JSON.stringify(langFromUrl));
    }
  }, [location.pathname]);

  // Función para cambiar el idioma
  const changeLanguage = (lang: Language) => {
    if (lang.code !== currentLanguage.code) {
      setCurrentLanguage(lang);
      localStorage.setItem('language', JSON.stringify(lang));
      
      // Actualizar atributo html lang
      document.documentElement.lang = lang.code;
      
      // Actualizar la URL para reflejar el nuevo idioma
      const newPath = getLocalizedPath(lang, location.pathname);
      navigate(newPath, { replace: true });
    }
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
      languages
    }}>
      {children}
    </LangContext.Provider>
  );
};
