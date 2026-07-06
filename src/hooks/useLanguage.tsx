
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

// Define los idiomas soportados
export const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' }
];

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (lang: { code: string; name: string }) => {
    if (lang.code !== i18n.language) {
      i18n.changeLanguage(lang.code);

      // NO manipulamos el pathname ni agregamos/eliminamos prefijos de idioma
      // Solo actualizamos idioma y preferencia
      localStorage.setItem('i18nextLng', lang.code);

      // Recargamos la página para asegurar que todos los componentes se actualicen por completo
      window.location.reload();
    }
  };

  return {
    currentLanguage,
    languages,
    changeLanguage
  };
};
