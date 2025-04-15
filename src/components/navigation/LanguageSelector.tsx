
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LangContext";

interface LanguageSelectorProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const LanguageSelector = ({ 
  isScrolled,
  isHomePage
}: LanguageSelectorProps) => {
  const { currentLanguage, changeLanguage, languages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar el dropdown cuando se hace clic fuera del selector
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLanguageChange = (lang: typeof languages[0]) => {
    changeLanguage(lang);
    setIsOpen(false);
  };
  
  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        type="button" 
        onClick={toggleDropdown}
        className={cn(
          "flex items-center gap-1 transition-colors py-1 px-2 rounded-md",
          isScrolled || !isHomePage
            ? "text-black hover:text-red-600 hover:bg-gray-100/80" 
            : "text-black hover:text-red-600 hover:bg-gray-100/30"
        )} 
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Globe className="h-5 w-5" />
        <span className="text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50">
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
      )}
    </div>
  );
};

export default LanguageSelector;
