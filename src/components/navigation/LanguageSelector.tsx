
import { cn } from "@/lib/utils";
import { Globe, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

interface LanguageSelectorProps {
  currentLanguage: { code: string; name: string };
  languages: Array<{ code: string; name: string }>;
  onLanguageChange: (lang: { code: string; name: string }) => void;
  isScrolled: boolean;
  isHomePage: boolean;
}

const LanguageSelector = ({ 
  currentLanguage, 
  languages, 
  onLanguageChange,
  isScrolled,
  isHomePage
}: LanguageSelectorProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLanguageChange = (lang: { code: string; name: string }) => {
    // Primero notificamos al componente padre del cambio de idioma
    onLanguageChange(lang);
    
    // Luego redirigimos a la URL correspondiente según el idioma seleccionado
    const currentPath = location.pathname;
    
    if (lang.code === 'es') {
      // Si el idioma seleccionado es español y estamos en una ruta en inglés, redirigir a la versión española
      if (currentPath.startsWith('/en')) {
        navigate(currentPath.replace(/^\/en/, ''));
      }
    } else if (lang.code === 'en') {
      // Si el idioma seleccionado es inglés y NO estamos en una ruta en inglés, redirigir a la versión inglesa
      if (!currentPath.startsWith('/en')) {
        navigate(`/en${currentPath}`);
      }
    }
  };

  return (
    <div className="relative group">
      <button 
        type="button" 
        className={cn(
          "flex items-center gap-1 transition-colors",
          isScrolled || !isHomePage
            ? "text-black hover:text-red-600" 
            : "text-black hover:text-red-600"
        )} 
        aria-expanded="false" 
        aria-haspopup="true"
      >
        <Globe className="h-5 w-5" />
        <span className="text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown className="h-4 w-4" />
      </button>
      <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
        {languages.map(lang => (
          <button 
            key={lang.code} 
            onClick={() => handleLanguageChange(lang)} 
            className={`block w-full text-left px-4 py-2 text-sm ${currentLanguage.code === lang.code ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-100"}`}
          >
            {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;
