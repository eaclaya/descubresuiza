
export const SITE_DOMAIN = "https://descubresuiza.com";
export const SITE_NAME = "Descubre Suiza";
export const SITE_DESCRIPTION = "Tours privados y experiencias únicas en Suiza con guías locales expertos";
export const CONTACT_EMAIL = "info@descubresuiza.com";
export const PHONE_NUMBER = "+41766242662";

// Redes sociales
export const SOCIAL_MEDIA = {
  instagram: "https://instagram.com/descubresuiza",
  facebook: "https://facebook.com/descubresuiza",
  twitter: "https://twitter.com/descubresuiza",
  youtube: "https://youtube.com/c/descubresuiza",
};

// Configuración SEO
export const DEFAULT_SEO = {
  title: "Tours Privados en Suiza | Guías Locales | Descubre Suiza",
  description: "Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_DOMAIN,
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_DOMAIN}https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/071af0a1-0e47-49c0-93a1-7e8f09842d70.png`,
        width: 1200,
        height: 630,
        alt: "Descubre Suiza - Tours privados con guías expertos",
      },
    ],
  },
};
