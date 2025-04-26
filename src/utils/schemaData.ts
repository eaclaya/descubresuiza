// Schema.org data for SEO structured data

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Descubre Suiza",
  "url": "https://descubresuiza.com",
  "logo": "https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png",
  "description": "Tours privados y personalizados por Suiza con guías locales expertos en español",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bahnhofstrasse 10",
    "addressLocality": "Zurich",
    "addressRegion": "ZH",
    "postalCode": "8001",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "47.3769",
    "longitude": "8.5417"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+41-XX-XXX-XXXX",
    "contactType": "customer service",
    "availableLanguage": ["Spanish", "English", "German", "French"]
  },
  "sameAs": [
    "https://www.facebook.com/descubresuiza",
    "https://www.instagram.com/descubresuiza",
    "https://twitter.com/descubresuiza"
  ]
};

export const tourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Tours Privados en Suiza",
  "description": "Tours privados en Suiza con guías locales expertos. Visita los Alpes Suizos, Zúrich, Interlaken y más destinos.",
  "touristType": ["Families", "Couples", "Solo travelers", "Groups"],
  "offers": {
    "@type": "Offer",
    "priceCurrency": "CHF",
    "priceRange": "CHF 200-1500"
  },
  "provider": {
    "@type": "TravelAgency",
    "name": "Descubre Suiza",
    "url": "https://descubresuiza.com"
  }
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Ofrecen tours en español?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí, todos nuestros guías hablan español fluido, además de otros idiomas como inglés, alemán o francés."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué incluyen los tours privados?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nuestros tours incluyen guía local privado, transporte en vehículo moderno, recorrido personalizado según sus intereses, y toda la información sobre la historia y cultura de Suiza."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cómo puedo reservar un tour?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Puede reservar directamente a través de nuestra página web, enviarnos un email, o contactarnos por teléfono o WhatsApp para coordinar los detalles de su visita."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto cuestan los tours por Suiza?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Los precios de nuestros tours varían según la duración, el destino y el número de personas. Ofrecemos opciones para todos los presupuestos, con tours desde 200 CHF por grupo."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué lugares de Suiza son imprescindibles?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Entre los destinos imprescindibles de Suiza están Zúrich, los Alpes Suizos (Grindelwald, Lauterbrunnen), el Lago de los Cuatro Cantones, Interlaken, Lucerna, y la región tradicional de Appenzell."
      }
    }
  ]
};

// Schema específico para la página de inicio
export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Descubre Suiza - Tours Privados con Guías Expertos en Español",
  "description": "Experimenta la auténtica Suiza con nuestros tours privados. Guías locales expertos, excursiones personalizadas y las mejores experiencias en Zúrich, Alpes y más destinos.",
  "url": "https://descubresuiza.com",
  "keywords": "tours suiza, excursiones suiza, guía turístico suiza, descubre suiza, vacaciones suiza, visitar suiza, experiencias suiza",
  "inLanguage": "es",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Descubre Suiza",
    "url": "https://descubresuiza.com"
  }
};

// Esquema específico para tour de Zúrich
export const zurichTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Tour de Zúrich - Visita Guiada por la Ciudad más Grande de Suiza",
  "description": "Tour privado por Zúrich con guía local experto. Visita los principales atractivos de la ciudad, las Cascadas del Rin y la fábrica de chocolate Lindt.",
  "touristType": ["Families", "Couples", "Solo travelers", "Groups"],
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Centro histórico de Zúrich"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Cascadas del Rin"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Fábrica de chocolate Lindt"
      }
    ]
  },
  "provider": {
    "@type": "TravelAgency",
    "name": "Descubre Suiza",
    "url": "https://descubresuiza.com"
  }
};

// Esquema específico para tour de Alpes
export const alpesTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Tour de los Alpes Suizos - Grindelwald y Lauterbrunnen",
  "description": "Tour privado por los majestuosos Alpes Suizos. Visita Grindelwald, Lauterbrunnen, el Lago Lungern y las impresionantes Cataratas de Giessbach.",
  "touristType": ["Families", "Couples", "Solo travelers", "Groups"],
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Grindelwald"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Lauterbrunnen"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Lago Lungern"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Cataratas de Giessbach"
      }
    ]
  },
  "provider": {
    "@type": "TravelAgency",
    "name": "Descubre Suiza",
    "url": "https://descubresuiza.com"
  }
};

// Esquema específico para tour de Appenzell
export const appenzellTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Tour de Appenzell - Suiza Tradicional y Rural",
  "description": "Descubre la auténtica Suiza rural con nuestro tour privado por Appenzell. Visita Kronberg Schlitteln, la cervecería Brauerei Locher y el Chocolarium.",
  "touristType": ["Families", "Couples", "Solo travelers", "Groups"],
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Appenzell"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Kronberg Schlitteln"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Brauerei Locher"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Chocolarium"
      }
    ]
  },
  "provider": {
    "@type": "TravelAgency",
    "name": "Descubre Suiza",
    "url": "https://descubresuiza.com"
  }
};

// Esquema específico para pack de tours
export const packTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Pack Promocional 3 Tours - Zúrich, Alpes y Appenzell",
  "description": "Pack exclusivo de 3 tours privados en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos y ahorra hasta un 20% con nuestro paquete promocional.",
  "touristType": ["Families", "Couples", "Solo travelers", "Groups"],
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Tour de Zúrich"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tour de los Alpes Suizos"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Tour de Appenzell"
      }
    ]
  },
  "provider": {
    "@type": "TravelAgency",
    "name": "Descubre Suiza",
    "url": "https://descubresuiza.com"
  }
};

// Breadcrumb schema for tour pages
export const breadcrumbTourSchema = (tourName: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": "https://descubresuiza.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tours",
        "item": "https://descubresuiza.com/tours"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tourName
      }
    ]
  };
};
