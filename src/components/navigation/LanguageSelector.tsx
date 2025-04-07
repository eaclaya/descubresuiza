
import { cn } from "@/lib/utils";
import { Globe, ChevronDown } from "lucide-react";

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
  // Filtrar el italiano si está presente en la lista de idiomas
  const filteredLanguages = languages.filter(lang => lang.code !== 'it');

  return (
    <div className="relative group">
      <button 
        type="button" 
        className={cn(
          "flex items-center gap-1 transition-colors",
          isScrolled || !isHomePage
            ? "text-gray-500 hover:text-red-600" 
            : "text-black hover:text-white/80"
        )} 
        aria-expanded="false" 
        aria-haspopup="true"
      >
        <Globe className="h-5 w-5" />
        <span className="text-sm">{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown className="h-4 w-4" />
      </button>
      <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
        {filteredLanguages.map(lang => (
          <button 
            key={lang.code} 
            onClick={() => onLanguageChange(lang)} 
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
