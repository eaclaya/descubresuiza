
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';

// Define los idiomas soportados
export const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' }
];

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  // Asegurar que siempre tengamos un idioma válido
  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (lang: { code: string; name: string }) => {
    if (lang.code !== i18n.language) {
      // Primero cambiamos el idioma en i18next
      i18n.changeLanguage(lang.code);
      
      // Update routes to reflect language change
      const currentPath = location.pathname;
      
      // Handle routes with language prefix
      if (currentPath.startsWith('/en/')) {
        // Change from English to Spanish (remove /en prefix)
        if (lang.code === 'es') {
          const newPath = currentPath.replace('/en', '');
          navigate(newPath + location.search);
        }
      } else if (currentPath.startsWith('/en')) {
        // Handle root English route
        if (lang.code === 'es') {
          navigate('/' + location.search);
        }
      } else {
        // Change from Spanish to English (add /en prefix)
        if (lang.code === 'en') {
          const newPath = '/en' + (currentPath === '/' ? '' : currentPath);
          navigate(newPath + location.search);
        }
      }
      
      // Store language preference in localStorage
      localStorage.setItem('i18nextLng', lang.code);
    }
  };

  return {
    currentLanguage,
    languages,
    changeLanguage
  };
};
