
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
      
      if (languagePrefixRegex.test(currentPath)) {
        // Replace current language prefix with new language
        const newPath = currentPath.replace(languagePrefixRegex, `/${lang.code}`);
        navigate(newPath);
      } else {
        // Add language prefix if not present
        if (lang.code !== 'es') { // Spanish is default, no need for prefix
          navigate(`/${lang.code}${currentPath}`);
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
