
// English and Spanish translations for the website

export type SupportedLanguages = 'es' | 'en' | 'de' | 'fr';

export const languageNames = {
  es: 'Español',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
};

export const defaultLanguage: SupportedLanguages = 'es';

// Common translations used across multiple pages
export const common = {
  es: {
    languageName: 'Español',
    siteTitle: 'Descubre Suiza',
    siteDescription: 'Tours privados y experiencias únicas en Suiza con guías locales expertos',
    navigation: {
      home: 'Inicio',
      tours: 'Tours',
      services: 'Servicios',
      experiences: 'Experiencias',
      about: 'Sobre Nosotros',
      team: 'Nuestro Equipo',
      fleet: 'Flota',
      contact: 'Contacto',
      faq: 'Preguntas Frecuentes',
      login: 'Iniciar Sesión',
      dashboard: 'Mi Cuenta',
      bookings: 'Mis Reservas',
    },
    buttons: {
      readMore: 'Leer más',
      bookNow: 'Reservar ahora',
      contactUs: 'Contáctanos',
      seeAll: 'Ver todos',
      learnMore: 'Saber más',
      viewDetails: 'Ver detalles',
      backToHome: 'Volver al inicio',
      goBack: 'Volver atrás',
    },
    footer: {
      quickLinks: 'Enlaces rápidos',
      legalInformation: 'Información legal',
      privacyPolicy: 'Política de privacidad',
      termsAndConditions: 'Términos y condiciones',
      cookiesPolicy: 'Política de cookies',
      followUs: 'Síguenos',
      contact: 'Contacto',
      allRightsReserved: 'Todos los derechos reservados',
    },
    forms: {
      name: 'Nombre',
      email: 'Correo electrónico',
      phone: 'Teléfono',
      message: 'Mensaje',
      subject: 'Asunto',
      submit: 'Enviar',
      required: 'Campo requerido',
      invalidEmail: 'Correo electrónico inválido',
      sending: 'Enviando...',
      messageSent: 'Mensaje enviado correctamente',
      errorSending: 'Error al enviar el mensaje',
      firstName: 'Nombre',
      lastName: 'Apellido',
      password: 'Contraseña',
      confirmPassword: 'Confirmar contraseña',
    },
    notFound: {
      title: 'Página no encontrada',
      message: 'Lo sentimos, la página que estás buscando no existe o ha sido movida.',
      lookingFor: '¿Buscabas alguno de nuestros tours?',
    },
    auth: {
      login: 'Iniciar sesión',
      register: 'Registrarse',
      forgotPassword: '¿Olvidaste tu contraseña?',
      alreadyHaveAccount: '¿Ya tienes una cuenta?',
      dontHaveAccount: '¿No tienes una cuenta?',
      createAccount: 'Crear una cuenta',
    },
    search: 'Buscar',
  },
  en: {
    languageName: 'English',
    siteTitle: 'Discover Switzerland',
    siteDescription: 'Private tours and unique experiences in Switzerland with expert local guides',
    navigation: {
      home: 'Home',
      tours: 'Tours',
      services: 'Services',
      experiences: 'Experiences',
      about: 'About Us',
      team: 'Our Team',
      fleet: 'Fleet',
      contact: 'Contact',
      faq: 'FAQ',
      login: 'Login',
      dashboard: 'My Account',
      bookings: 'My Bookings',
    },
    buttons: {
      readMore: 'Read more',
      bookNow: 'Book now',
      contactUs: 'Contact us',
      seeAll: 'See all',
      learnMore: 'Learn more',
      viewDetails: 'View details',
      backToHome: 'Back to home',
      goBack: 'Go back',
    },
    footer: {
      quickLinks: 'Quick links',
      legalInformation: 'Legal information',
      privacyPolicy: 'Privacy policy',
      termsAndConditions: 'Terms and conditions',
      cookiesPolicy: 'Cookies policy',
      followUs: 'Follow us',
      contact: 'Contact',
      allRightsReserved: 'All rights reserved',
    },
    forms: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      subject: 'Subject',
      submit: 'Submit',
      required: 'Required field',
      invalidEmail: 'Invalid email',
      sending: 'Sending...',
      messageSent: 'Message sent successfully',
      errorSending: 'Error sending message',
      firstName: 'First name',
      lastName: 'Last name',
      password: 'Password',
      confirmPassword: 'Confirm password',
    },
    notFound: {
      title: 'Page not found',
      message: 'Sorry, the page you are looking for does not exist or has been moved.',
      lookingFor: 'Were you looking for one of our tours?',
    },
    auth: {
      login: 'Login',
      register: 'Register',
      forgotPassword: 'Forgot your password?',
      alreadyHaveAccount: 'Already have an account?',
      dontHaveAccount: 'Don\'t have an account?',
      createAccount: 'Create an account',
    },
    search: 'Search',
  },
  de: {
    languageName: 'Deutsch',
    // Placeholder for German translation
  },
  fr: {
    languageName: 'Français',
    // Placeholder for French translation
  }
};

// Home page translations
export const home = {
  es: {
    hero: {
      title: 'Tours Privados en Suiza',
      subtitle: 'Experiencias únicas con guías locales expertos',
      cta: 'Descubre nuestros tours',
    },
    features: {
      title: 'Por qué elegirnos',
      subtitle: 'Desde 2008 creando experiencias inolvidables',
    },
    testimonials: {
      title: 'Lo que dicen nuestros clientes',
      subtitle: 'Experiencias de viajeros como tú',
    },
    destinations: {
      title: 'Destinos Populares',
      subtitle: 'Descubre los lugares más emblemáticos de Suiza',
      seeAll: 'Ver todos los destinos',
    },
    cta: {
      title: 'Planifica tu viaje a Suiza',
      subtitle: 'Déjanos ayudarte a crear la experiencia perfecta',
      button: 'Contacta con nosotros',
    },
  },
  en: {
    hero: {
      title: 'Private Tours in Switzerland',
      subtitle: 'Unique experiences with expert local guides',
      cta: 'Discover our tours',
    },
    features: {
      title: 'Why choose us',
      subtitle: 'Creating unforgettable experiences since 2008',
    },
    testimonials: {
      title: 'What our clients say',
      subtitle: 'Experiences from travelers like you',
    },
    destinations: {
      title: 'Popular Destinations',
      subtitle: 'Discover Switzerland\'s most iconic places',
      seeAll: 'See all destinations',
    },
    cta: {
      title: 'Plan your trip to Switzerland',
      subtitle: 'Let us help you create the perfect experience',
      button: 'Contact us',
    },
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// Tours page translations
export const tours = {
  es: {
    title: 'Nuestros Tours',
    subtitle: 'Experiencias únicas en Suiza',
    search: 'Buscar tours...',
    filters: {
      all: 'Todos',
      duration: 'Duración',
      price: 'Precio',
      location: 'Ubicación',
    },
    tourTypes: {
      zurich: 'Tour de Zúrich',
      alpes: 'Tour de los Alpes Suizos',
      appenzell: 'Tour de Appenzell',
      pack: 'Pack Promocional',
      personalizado: 'Tour Personalizado',
    },
    tourInfo: {
      duration: 'Duración',
      groupSize: 'Tamaño del grupo',
      includes: 'Incluye',
      notIncludes: 'No incluye',
      price: 'Precio',
      from: 'Desde',
      perPerson: 'por persona',
      bookNow: 'Reservar ahora',
      itinerary: 'Itinerario',
      highlights: 'Destacados',
      location: 'Ubicación',
      tourIncludes: 'El tour incluye',
    },
    hours: 'horas',
    days: 'días',
    people: 'personas',
  },
  en: {
    title: 'Our Tours',
    subtitle: 'Unique experiences in Switzerland',
    search: 'Search tours...',
    filters: {
      all: 'All',
      duration: 'Duration',
      price: 'Price',
      location: 'Location',
    },
    tourTypes: {
      zurich: 'Zurich Tour',
      alpes: 'Swiss Alps Tour',
      appenzell: 'Appenzell Tour',
      pack: 'Promotional Pack',
      personalizado: 'Custom Tour',
    },
    tourInfo: {
      duration: 'Duration',
      groupSize: 'Group size',
      includes: 'Includes',
      notIncludes: 'Not includes',
      price: 'Price',
      from: 'From',
      perPerson: 'per person',
      bookNow: 'Book now',
      itinerary: 'Itinerary',
      highlights: 'Highlights',
      location: 'Location',
      tourIncludes: 'Tour includes',
    },
    hours: 'hours',
    days: 'days',
    people: 'people',
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// Contact page translations
export const contact = {
  es: {
    title: 'Contacta con nosotros',
    subtitle: 'Estamos aquí para resolver todas tus dudas sobre nuestros tours por Suiza.',
    form: {
      title: 'Envíanos un mensaje',
      name: 'Nombre completo',
      email: 'Email',
      phone: 'Teléfono (opcional)',
      travelDate: 'Fecha aproximada de viaje',
      tourInterest: 'Tour de interés',
      message: 'Mensaje',
      privacyPolicy: 'Acepto la política de privacidad y el tratamiento de mis datos',
      send: 'Enviar mensaje',
      messageSent: '¡Mensaje enviado con éxito!',
      messageConfirmation: 'Nos pondremos en contacto contigo lo antes posible.',
    },
    contactInfo: {
      title: 'Información de contacto',
      phone: 'Teléfono',
      phoneHours: 'Lunes a Viernes: 9:00 - 18:00',
      email: 'Email',
      emailResponse: 'Respondemos en 24-48h',
      office: 'Oficina central',
      officeHours: 'Horario de atención',
      weekdays: 'Lunes a Viernes: 9:00 - 18:00',
      weekends: 'Sábados: 10:00 - 14:00 (CET)',
    },
  },
  en: {
    title: 'Contact us',
    subtitle: 'We are here to answer all your questions about our Switzerland tours.',
    form: {
      title: 'Send us a message',
      name: 'Full name',
      email: 'Email',
      phone: 'Phone (optional)',
      travelDate: 'Approximate travel date',
      tourInterest: 'Tour of interest',
      message: 'Message',
      privacyPolicy: 'I accept the privacy policy and the processing of my data',
      send: 'Send message',
      messageSent: 'Message sent successfully!',
      messageConfirmation: 'We will contact you as soon as possible.',
    },
    contactInfo: {
      title: 'Contact information',
      phone: 'Phone',
      phoneHours: 'Monday to Friday: 9:00 AM - 6:00 PM',
      email: 'Email',
      emailResponse: 'We respond within 24-48h',
      office: 'Main office',
      officeHours: 'Office hours',
      weekdays: 'Monday to Friday: 9:00 AM - 6:00 PM',
      weekends: 'Saturday: 10:00 AM - 2:00 PM (CET)',
    },
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// FAQ page translations
export const faq = {
  es: {
    title: 'Preguntas Frecuentes',
    questions: [
      {
        question: "¿Cuál es la política de cancelación?",
        answer: "Ofrecemos una política de cancelación flexible:\n\n- Cancelación hasta 24 horas antes: reembolso completo\n- Menos de 24 horas: no hay reembolso\n\nPara casos especiales (enfermedad, etc.), contáctanos y evaluaremos tu situación."
      },
      {
        question: "¿En qué idiomas ofrecen los tours?",
        answer: "Contamos con guías turísticos multilingües que hablan español, inglés, francés, italiano y árabe. Indica tu preferencia de idioma al reservar."
      },
      {
        question: "¿Qué incluye el precio del tour?",
        answer: "El precio generalmente incluye transporte, alojamiento (si es un tour de varios días), entradas a atracciones y guía turístico. Los detalles específicos se encuentran en la descripción de cada tour."
      },
      {
        question: "¿Cómo puedo reservar un tour?",
        answer: "Puedes reservar directamente a través de nuestro sitio web. Selecciona el tour deseado, elige la fecha y el número de participantes, y sigue los pasos para completar la reserva."
      },
      {
        question: "¿Es seguro viajar en Suiza?",
        answer: "Suiza es uno de los países más seguros del mundo. Sin embargo, recomendamos tomar precauciones básicas, como cuidar tus pertenencias y seguir las indicaciones de seguridad."
      }
    ]
  },
  en: {
    title: 'Frequently Asked Questions',
    questions: [
      {
        question: "What is the cancellation policy?",
        answer: "We offer a flexible cancellation policy:\n\n- Cancellation up to 24 hours before: full refund\n- Less than 24 hours: no refund\n\nFor special cases (illness, etc.), contact us and we will evaluate your situation."
      },
      {
        question: "In what languages do you offer tours?",
        answer: "We have multilingual tour guides who speak Spanish, English, French, Italian, and Arabic. Please indicate your language preference when booking."
      },
      {
        question: "What does the tour price include?",
        answer: "The price generally includes transportation, accommodation (for multi-day tours), entrance fees to attractions, and tour guide. Specific details can be found in each tour description."
      },
      {
        question: "How can I book a tour?",
        answer: "You can book directly through our website. Select the desired tour, choose the date and number of participants, and follow the steps to complete the booking."
      },
      {
        question: "Is it safe to travel in Switzerland?",
        answer: "Switzerland is one of the safest countries in the world. However, we recommend taking basic precautions, such as looking after your belongings and following safety guidelines."
      }
    ]
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// Our Team page translations
export const team = {
  es: {
    title: 'Nuestro Equipo',
    subtitle: 'En Descubre Suiza, creemos que la clave de una experiencia inolvidable radica en el talento y la dedicación de nuestro equipo.',
    description: 'Nuestro equipo está formado por guías locales y profesionales apasionados por Suiza, su cultura, sus paisajes y su historia. Cada uno aporta su conocimiento y personalidad para crear experiencias únicas y adaptadas a cada viajero.',
    specialties: 'Especialidades',
    values: {
      title: 'Valores que nos definen',
      passion: {
        title: 'Pasión',
        description: 'Amamos lo que hacemos y lo transmitimos en cada experiencia.'
      },
      excellence: {
        title: 'Excelencia',
        description: 'Buscamos la perfección en cada detalle de nuestros tours.'
      },
      authenticity: {
        title: 'Autenticidad',
        description: 'Creamos experiencias genuinas alejadas del turismo masificado.'
      }
    },
    joinUs: {
      title: '¿Te apasiona Suiza y el turismo?',
      description: 'Si tienes experiencia en el sector turístico, conoces Suiza y te gustaría formar parte de un equipo dinámico y apasionado, nos encantaría conocerte.',
      button: 'Contáctanos'
    }
  },
  en: {
    title: 'Our Team',
    subtitle: 'At Discover Switzerland, we believe that the key to an unforgettable experience lies in the talent and dedication of our team.',
    description: 'Our team is made up of local guides and professionals passionate about Switzerland, its culture, landscapes, and history. Each brings their knowledge and personality to create unique experiences tailored to each traveler.',
    specialties: 'Specialties',
    values: {
      title: 'Values that define us',
      passion: {
        title: 'Passion',
        description: 'We love what we do and convey it in every experience.'
      },
      excellence: {
        title: 'Excellence',
        description: 'We seek perfection in every detail of our tours.'
      },
      authenticity: {
        title: 'Authenticity',
        description: 'We create genuine experiences away from mass tourism.'
      }
    },
    joinUs: {
      title: 'Are you passionate about Switzerland and tourism?',
      description: 'If you have experience in the tourism sector, know Switzerland, and would like to be part of a dynamic and passionate team, we would love to meet you.',
      button: 'Contact us'
    }
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// Fleet page translations
export const fleet = {
  es: {
    title: 'Nuestra Flota de Vehículos',
    subtitle: 'Viaja con estilo y confort en los mejores vehículos por toda Suiza',
    description: 'Disfruta de la mejor experiencia de viaje en nuestra moderna flota de vehículos Mercedes-Benz, equipados con todas las comodidades para tu viaje por Suiza.',
    features: {
      comfort: {
        title: 'Máximo Confort',
        description: 'Asientos ergonómicos, climatización avanzada y generoso espacio interior para que disfrutes cada kilómetro.'
      },
      safety: {
        title: 'Seguridad Garantizada',
        description: 'Vehículos equipados con los más avanzados sistemas de seguridad y conductores profesionales.'
      },
      capacity: {
        title: 'Capacidad Adaptable',
        description: 'Diferentes modelos y configuraciones para grupos de todos los tamaños, desde parejas hasta grupos de hasta 8 personas.'
      }
    }
  },
  en: {
    title: 'Our Vehicle Fleet',
    subtitle: 'Travel with style and comfort in the best vehicles throughout Switzerland',
    description: 'Enjoy the best travel experience in our modern fleet of Mercedes-Benz vehicles, equipped with all the comforts for your journey through Switzerland.',
    features: {
      comfort: {
        title: 'Maximum Comfort',
        description: 'Ergonomic seats, advanced climate control, and generous interior space for you to enjoy every kilometer.'
      },
      safety: {
        title: 'Guaranteed Safety',
        description: 'Vehicles equipped with the most advanced safety systems and professional drivers.'
      },
      capacity: {
        title: 'Adaptable Capacity',
        description: 'Different models and configurations for groups of all sizes, from couples to groups of up to 8 people.'
      }
    }
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// My Bookings page translations
export const myBookings = {
  es: {
    title: 'Mis Reservas',
    tabs: {
      all: 'Todas',
      confirmed: 'Confirmadas',
      pending: 'Pendientes',
      completed: 'Completadas',
      cancelled: 'Canceladas',
    },
    noBookings: {
      title: 'No tienes reservas',
      description: 'Explora nuestros tours y experiencias para tu próxima aventura en Suiza.',
      button: 'Ver Tours Disponibles',
    },
    details: {
      totalPaid: 'Total pagado:',
      viewDetails: 'Ver detalles',
      cancelBooking: 'Cancelar reserva',
      rateExperience: 'Valorar experiencia',
    },
    status: {
      confirmed: 'Confirmada',
      pending: 'Pendiente',
      cancelled: 'Cancelada',
      completed: 'Completada',
    },
  },
  en: {
    title: 'My Bookings',
    tabs: {
      all: 'All',
      confirmed: 'Confirmed',
      pending: 'Pending',
      completed: 'Completed',
      cancelled: 'Cancelled',
    },
    noBookings: {
      title: 'You have no bookings',
      description: 'Explore our tours and experiences for your next adventure in Switzerland.',
      button: 'View Available Tours',
    },
    details: {
      totalPaid: 'Total paid:',
      viewDetails: 'View details',
      cancelBooking: 'Cancel booking',
      rateExperience: 'Rate experience',
    },
    status: {
      confirmed: 'Confirmed',
      pending: 'Pending',
      cancelled: 'Cancelled',
      completed: 'Completed',
    },
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// 404 Not Found page translations
export const notFound = {
  es: {
    title: 'Página no encontrada',
    subtitle: 'Error 404',
    message: 'Lo sentimos, la página que estás buscando no existe o ha sido movida.',
    actions: {
      backButton: 'Volver atrás',
      homeButton: 'Ir a inicio',
    },
    lookingFor: '¿Buscabas alguno de nuestros tours?',
    tours: {
      zurich: 'Tour de Zúrich',
      alpes: 'Tour Alpes Suizos',
      appenzell: 'Tour de Appenzell',
      all: 'Ver todos los tours',
    },
  },
  en: {
    title: 'Page not found',
    subtitle: '404 Error',
    message: 'Sorry, the page you are looking for does not exist or has been moved.',
    actions: {
      backButton: 'Go back',
      homeButton: 'Go to home',
    },
    lookingFor: 'Were you looking for one of our tours?',
    tours: {
      zurich: 'Zurich Tour',
      alpes: 'Swiss Alps Tour',
      appenzell: 'Appenzell Tour',
      all: 'See all tours',
    },
  },
  de: {
    // Placeholder for German translations
  },
  fr: {
    // Placeholder for French translations
  }
};

// Path mappings for language-specific URLs
export const pathTranslations = {
  es: {
    '/': '/',
    '/tours': '/tours',
    '/tours/zurich': '/tours/zurich',
    '/tours/alpes': '/tours/alpes',
    '/tours/appenzell': '/tours/appenzell',
    '/tours/pack': '/tours/pack',
    '/tours/personalizado': '/tours/personalizado',
    '/sobre-nosotros': '/sobre-nosotros',
    '/nuestro-equipo': '/nuestro-equipo',
    '/flota': '/flota',
    '/contacto': '/contacto',
    '/faq': '/faq',
    '/login': '/login',
    '/registro': '/registro',
    '/dashboard': '/dashboard',
    '/mis-reservas': '/mis-reservas',
    '/politica-privacidad': '/politica-privacidad',
    '/terminos-condiciones': '/terminos-condiciones',
    '/politica-cookies': '/politica-cookies',
    '/404': '/404',
  },
  en: {
    '/': '/en',
    '/tours': '/en/tours',
    '/tours/zurich': '/en/tours/zurich',
    '/tours/alpes': '/en/tours/swiss-alps',
    '/tours/appenzell': '/en/tours/appenzell',
    '/tours/pack': '/en/tours/pack',
    '/tours/personalizado': '/en/tours/custom',
    '/sobre-nosotros': '/en/about-us',
    '/nuestro-equipo': '/en/our-team',
    '/flota': '/en/fleet',
    '/contacto': '/en/contact',
    '/faq': '/en/faq',
    '/login': '/en/login',
    '/registro': '/en/register',
    '/dashboard': '/en/dashboard',
    '/mis-reservas': '/en/my-bookings',
    '/politica-privacidad': '/en/privacy-policy',
    '/terminos-condiciones': '/en/terms-conditions',
    '/politica-cookies': '/en/cookies-policy',
    '/404': '/en/404',
  },
  de: {
    // Placeholder for German URL translations
  },
  fr: {
    // Placeholder for French URL translations
  }
};
