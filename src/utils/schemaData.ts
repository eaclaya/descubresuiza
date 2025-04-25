export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Descubre Suiza",
  "url": "https://descubresuiza.com/",
  "logo": "https://descubresuiza.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+41783091813",
    "contactType": "customer service",
    "availableLanguage": ["Spanish", "English", "French", "Italian", "Arabic"]
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Wilenstrasse 36",
    "addressLocality": "Rickenbach",
    "postalCode": "9532",
    "addressRegion": "Thurgau",
    "addressCountry": "CH"
  },
  "sameAs": [
    "https://www.facebook.com/descubresuiza",
    "https://www.instagram.com/descubresuiza/",
    "https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html"
  ]
};

export const breadcrumbTourSchema = (tourName: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": "https://descubresuiza.com/"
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
      "name": tourName,
      "item": `https://descubresuiza.com/tour/${tourName.toLowerCase().replace(/\s+/g, '-')}`
    }
  ]
});

export const zurichTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  "name": "Tour por Zúrich con Descubre Suiza",
  "description": "Tour privado por Zúrich con guía experto en español. Visita el casco antiguo, las Cascadas del Rin y la Fábrica de Chocolate Lindt.",
  "url": "https://descubresuiza.com/tours/zurich",
  "image": "https://descubresuiza.com/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Zúrich",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.3769,
    "longitude": 8.5417
  },
  "telephone": "+41783091813",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "09:00",
    "closes": "18:00"
  },
  "priceRange": "CHF 249"
};

export const alpesTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  "name": "Tour por los Alpes Suizos con Descubre Suiza",
  "description": "Tour privado por los Alpes Suizos. Visita Grindelwald, Lauterbrunnen, el lago Lungern y las Cataratas Giessbach con guía experto en español.",
  "url": "https://descubresuiza.com/tours/alpes",
  "image": "https://descubresuiza.com/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Berna",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 46.6863,
    "longitude": 8.0424
  },
  "telephone": "+41783091813",
  "priceRange": "CHF 349"
};

export const appenzellTourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  "name": "Tour por Appenzell con Descubre Suiza",
  "description": "Tour privado por Appenzell, la Suiza más tradicional. Visita la cervecería local, el Kronberg Schlitteln y el Chocolarium con guía experto.",
  "url": "https://descubresuiza.com/tours/appenzell",
  "image": "https://descubresuiza.com/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Appenzell",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.3287,
    "longitude": 9.4086
  },
  "telephone": "+41783091813",
  "priceRange": "CHF 299"
};
