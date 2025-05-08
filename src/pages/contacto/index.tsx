
import React from 'react';
import Contacto from "../Contacto";
import { useEffect } from 'react';
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

const ContactoPage: React.FC = () => {
  const { t } = useTranslation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('contact.title')} | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Contact our team of Swiss travel experts for personalized tour information, bookings, or any questions about our Switzerland experiences."
        />
        <meta name="keywords" content="contact switzerland tours, swiss travel experts, book switzerland tour, discover switzerland contact" />
        <link rel="canonical" href="https://descubresuiza.com/en/contacto" />
      </Helmet>
      <Contacto />
    </>
  );
};

export default ContactoPage;
