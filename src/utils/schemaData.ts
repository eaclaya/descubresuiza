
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
    "addressCountry": "Switzerland"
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
    "name": "Descubre Suiza"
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
    }
  ]
};
