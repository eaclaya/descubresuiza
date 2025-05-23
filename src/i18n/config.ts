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
    // Espacios de nombres por defecto
    defaultNS: 'common',
    // Opciones de interpolación
    interpolation: {
      escapeValue: false, // No es necesario con React
    },
    react: {
      useSuspense: true,
    },
  });

// --- AÑADE traducciones faltantes de reservations para ES y EN ---
i18n.addResourceBundle('es', 'common', {
  reservations: {
    title: "Mis reservas",
    all: "Todas",
    confirmed: "Confirmadas",
    pending: "Pendientes",
    completed: "Completadas",
    canceled: "Canceladas",
    noReservations: "No tienes reservas aún.",
    exploreTours: "¡Explora nuestros tours y vive nuevas experiencias!",
    viewAvailableTours: "Ver tours disponibles",
    metaDescription: "Gestiona tus reservas y tours con Descubre Suiza",
    tryAgain: "Intentar nuevamente",
    bookingNumber: "Reserva N°",
    unknownTour: "Tour desconocido",
    unknownLocation: "Ubicación no especificada",
    statusConfirmed: "Confirmada",
    statusPending: "Pendiente",
    statusCanceled: "Cancelada",
    statusCompleted: "Completada",
    couldNotLoad: "No pudimos cargar tus reservas",
    person: "persona",
    people: "personas",
    totalPaid: "Total pagado",
    viewDetails: "Ver detalles",
    cancelReservation: "Cancelar reserva",
    rateExperience: "Valorar experiencia",
    noReservationsStatus: "No tienes reservas {{status}}.",
  }
}, true, true);

i18n.addResourceBundle('en', 'common', {
  reservations: {
    title: "My reservations",
    all: "All",
    confirmed: "Confirmed",
    pending: "Pending",
    completed: "Completed",
    canceled: "Cancelled",
    noReservations: "You have no reservations yet.",
    exploreTours: "Explore our tours and enjoy new experiences!",
    viewAvailableTours: "View available tours",
    metaDescription: "Manage your bookings and tours with Descubre Suiza",
    tryAgain: "Try again",
    bookingNumber: "Booking N°",
    unknownTour: "Unknown tour",
    unknownLocation: "No location specified",
    statusConfirmed: "Confirmed",
    statusPending: "Pending",
    statusCanceled: "Cancelled",
    statusCompleted: "Completed",
    couldNotLoad: "We couldn't load your reservations",
    person: "person",
    people: "people",
    totalPaid: "Total paid",
    viewDetails: "View details",
    cancelReservation: "Cancel reservation",
    rateExperience: "Rate experience",
    noReservationsStatus: "You have no {{status}} reservations.",
  }
}, true, true);

export default i18n;
