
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
      
      // Si estamos usando rutas con prefijo de idioma, redirigir a la ruta equivalente
      // en el nuevo idioma
      const currentPath = location.pathname;
      
      // Implementación simple: solo cambiamos el idioma sin cambiar la ruta
      // En una implementación más avanzada, podrías querer manejar rutas con prefijos de idioma
      
      // Almacenar preferencia en localStorage
      localStorage.setItem('i18nextLng', lang.code);
    }
  };

  return {
    currentLanguage,
    languages,
    changeLanguage
  };
};
