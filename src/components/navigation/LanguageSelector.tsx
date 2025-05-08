
import { cn } from "@/lib/utils";
import { Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useTranslation } from "react-i18next";

interface LanguageSelectorProps {
  isScrolled: boolean;
  isHomePage: boolean;
  // The following props are optional since we can use useLanguage inside the component
  currentLanguage?: { code: string; name: string };
  languages?: { code: string; name: string }[];
  onLanguageChange?: (lang: { code: string; name: string }) => void;
}

const LanguageSelector = ({ 
  isScrolled,
  isHomePage,
  currentLanguage: propCurrentLanguage,
  languages: propLanguages,
  onLanguageChange: propOnLanguageChange
}: LanguageSelectorProps) => {
  const { t } = useTranslation();
  const { currentLanguage: hookCurrentLanguage, languages: hookLanguages, changeLanguage } = useLanguage();
  
  // Use props if provided, otherwise use values from the hook
  const currentLanguage = propCurrentLanguage || hookCurrentLanguage;
  const languages = propLanguages || hookLanguages;
  const handleLanguageChange = propOnLanguageChange || changeLanguage;
  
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
