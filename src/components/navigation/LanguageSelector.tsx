
import { useState, useRef } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage, Language } from "@/context/LanguageContext";
import { useOnClickOutside } from "@/hooks/use-click-outside";

interface LanguageSelectorProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const LanguageSelector = ({ isScrolled, isHomePage }: LanguageSelectorProps) => {
  const { currentLanguage, changeLanguage, languages, t } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useOnClickOutside(dropdownRef, () => setIsDropdownOpen(false));

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLanguageChange = (lang: Language) => {
    changeLanguage(lang);
    setIsDropdownOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative">
      <button 
        type="button" 
        className={cn(
          "flex items-center gap-1 transition-colors",
          isScrolled || !isHomePage
            ? "text-black hover:text-red-600" 
            : "text-black hover:text-red-600"
        )} 
        onClick={toggleDropdown}
        aria-expanded={isDropdownOpen} 
        aria-haspopup="true"
        aria-label={t('misc.language')}
      >
        <Globe className="h-5 w-5" />
        <span className="text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown className={cn(
          "h-4 w-4 transition-transform", 
          isDropdownOpen ? "rotate-180" : ""
        )} />
      </button>
      
      {isDropdownOpen && (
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
