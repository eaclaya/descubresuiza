
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';

// Define los idiomas soportados
export const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' }
];

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (lang: { code: string; name: string }) => {
    if (lang.code !== i18n.language) {
      i18n.changeLanguage(lang.code);
      
      // Update routes to reflect language change
      const currentPath = location.pathname;
      const languagePrefixRegex = /^\/(es|en|de|fr)/;
      
      let newPath;
      if (languagePrefixRegex.test(currentPath)) {
        // Replace current language prefix with new language
        newPath = currentPath.replace(languagePrefixRegex, lang.code === 'es' ? '' : `/${lang.code}`);
        if (newPath === '') newPath = '/'; // If path becomes empty, use root
      } else {
        // Add language prefix if not present and not default language
        newPath = lang.code === 'es' ? currentPath : `/${lang.code}${currentPath}`;
      }
      
      // Preserve query parameters if they exist
      const queryParams = location.search;
      
      // Navigate to the new path
      navigate(newPath + queryParams);
      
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
