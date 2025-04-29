
import { cn } from "@/lib/utils";
import { Globe, ChevronDown } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useLanguageStore } from "@/services/languageService";

interface LanguageSelectorProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const LanguageSelector = ({ isScrolled, isHomePage }: LanguageSelectorProps) => {
  const { currentLanguage: languageCode, changeLanguage } = useTranslation();
  const { languages, currentLanguage } = useLanguageStore();

  const handleLanguageChange = (lang: { code: string; name: string }) => {
    changeLanguage(lang.code);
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
