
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
    // Idiomas soportados
    supportedLngs: ['es', 'en'],
    // Idioma por defecto
    fallbackLng: 'es',
    // Nivel de debug
    debug: process.env.NODE_ENV === 'development',
    // Opciones de detección de idioma
    detection: {
      order: ['path', 'localStorage', 'navigator', 'cookie'],
      caches: ['localStorage', 'cookie'],
    },
    // Opciones de backend
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    // Espacios de nombres por defecto
    defaultNS: 'common',
    // Opciones de interpolación
    interpolation: {
      escapeValue: false, // No es necesario con React
    },
    react: {
      useSuspense: false, // Cambiamos esto para evitar problemas de carga
    },
  });

export default i18n;
