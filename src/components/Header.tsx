
import TopNav from "./TopNav";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Header = () => {
  const [currentLanguage, setCurrentLanguage] = useState<{ code: string; name: string }>({ 
    code: 'es', 
    name: 'Español' 
  });
  const location = useLocation();
  
  // Detectar el idioma basado en la URL al cargar la página
  useEffect(() => {
    if (location.pathname.startsWith('/en')) {
      setCurrentLanguage({ code: 'en', name: 'English' });
    } else {
      setCurrentLanguage({ code: 'es', name: 'Español' });
    }
  }, [location.pathname]);
  
  const languages = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
  ];

  const handleLanguageChange = (lang: { code: string; name: string }) => {
    setCurrentLanguage(lang);
  };

  return (
    <TopNav 
      currentLanguage={currentLanguage} 
      languages={languages} 
      onLanguageChange={handleLanguageChange} 
    />
  );
};

export default Header;
