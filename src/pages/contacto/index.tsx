
import React from 'react';
import Contacto from "../Contacto";
import { useEffect } from 'react';

const ContactoPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return <Contacto />;
};

export default ContactoPage;
