
import React from 'react';
import Contacto from "../Contacto";
import { useEffect } from 'react';
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/hooks/useLanguage";

const ContactoPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { currentLanguage } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Build canonical URL based on the current language
  const canonicalUrl = `https://descubresuiza.com${currentLanguage.code !== 'es' ? '/' + currentLanguage.code : ''}/contacto`;
  
  return (
    <>
      <Helmet>
        <title>{t('contact.title')} | Discover Switzerland</title>
        <meta 
          name="description" 
          content={t('contact.metaDescription')}
        />
        <meta name="keywords" content="contact switzerland tours, swiss travel experts, book switzerland tour, discover switzerland contact" />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/contacto" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/contacto" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/contacto" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/contacto" />
      </Helmet>
      <Contacto />
    </>
  );
};

export default ContactoPage;
