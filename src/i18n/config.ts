
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

i18n
  // Carga las traducciones usando http (public/locales)
  .use(Backend)
  // Detecta el idioma del usuario
  .use(LanguageDetector)
  // Pasa el i18n a react-i18next
  .use(initReactI18next)
  // Inicializa i18n
  .init({
    // SOLO idiomas soportados (removido de y fr)
    supportedLngs: ['es', 'en'],
    // Idioma por defecto
    fallbackLng: 'es',
    // Nivel de debug
    debug: process.env.NODE_ENV === 'development',
    // Opciones de detección de idioma
    detection: {
      order: ['path', 'cookie', 'localStorage', 'navigator'],
      caches: ['cookie', 'localStorage'],
      lookupFromPathIndex: 0,
    },
    // Opciones de backend
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    // Espacios de nombres por defecto y disponibles
    defaultNS: 'common',
    ns: ['common', 'faq', 'testimonios', 'nuestro-equipo', 'sobre-nosotros'],
    // Opciones de interpolación
    interpolation: {
      escapeValue: false, // No es necesario con React
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;
