
import { cn } from "@/lib/utils";
import { Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { SupportedLanguages, languageNames } from "@/utils/i18n/translations";

interface LanguageSelectorProps {
  currentLanguage?: { code: string; name: string };
  languages?: Array<{ code: string; name: string }>;
  onLanguageChange?: (lang: { code: string; name: string }) => void;
  isScrolled?: boolean;
  isHomePage?: boolean;
  className?: string;
}

const LanguageSelector = ({ 
  isScrolled = false,
  isHomePage = false,
  className
}: LanguageSelectorProps) => {
  const { currentLanguage, changeLanguage } = useLanguage();
  
  // Convert the supported languages to the format expected by the component
  const availableLanguages = Object.keys(languageNames).map(code => ({
    code,
    name: languageNames[code as SupportedLanguages]
  }));

  const handleLanguageChange = (lang: { code: string; name: string }) => {
    changeLanguage(lang.code as SupportedLanguages);
  };

  return (
    <div className={cn("relative group", className)}>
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
        <span className="text-sm font-medium">{currentLanguage.toUpperCase()}</span>
        <ChevronDown className="h-4 w-4" />
      </button>
      <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
        {availableLanguages.map(lang => (
          <button 
            key={lang.code} 
            onClick={() => handleLanguageChange(lang)} 
            className={`block w-full text-left px-4 py-2 text-sm ${currentLanguage === lang.code ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-100"}`}
          >
            {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;
