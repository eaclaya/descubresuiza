
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useTranslation } from "react-i18next";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";

interface LanguageSelectorProps {
  isScrolled: boolean;
  isHomePage: boolean;
  isTransparent?: boolean;
  // The following props are optional since we can use useLanguage inside the component
  currentLanguage?: { code: string; name: string };
  languages?: { code: string; name: string }[];
  onLanguageChange?: (lang: { code: string; name: string }) => void;
}

const LanguageSelector = ({ 
  isScrolled,
  isHomePage,
  isTransparent = false,
  currentLanguage: propCurrentLanguage,
  languages: propLanguages,
  onLanguageChange: propOnLanguageChange
}: LanguageSelectorProps) => {
  const { t } = useTranslation();
  // SOLO idiomas soportados
  const { currentLanguage: hookCurrentLanguage, languages: hookLanguages, changeLanguage } = useLanguage();
  const supportedLanguages = hookLanguages.filter(lang => lang.code === 'es' || lang.code === 'en');
  const [open, setOpen] = useState(false);

  const currentLanguage = propCurrentLanguage || hookCurrentLanguage;
  const languages = propLanguages?.filter(lang => lang.code === 'es' || lang.code === 'en') || supportedLanguages;
  const handleLanguageChange = (lang: { code: string; name: string }) => {
    const changeFn = propOnLanguageChange || changeLanguage;
    changeFn(lang);
    setOpen(false);
  };

  const textColorClass = isTransparent ? "text-white" : "text-black";
  const hoverColorClass = isTransparent ? "hover:text-red-600 hover:bg-white/20" : "hover:text-red-600 hover:bg-gray-100";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button 
          type="button" 
          className={cn(
            "flex items-center gap-1 transition-colors p-2 rounded-md",
            textColorClass,
            hoverColorClass
          )} 
          aria-label={t('navigation.languageSelector')}
          title={t('navigation.languageSelector')}
          style={{
            backgroundColor: isTransparent ? 'transparent' : undefined,
            background: isTransparent ? 'none' : undefined
          }}
        >
          <Globe className="h-5 w-5" />
          <span className="text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-0 z-[1000] bg-white rounded-lg shadow-lg border" align="end">
        <div className="bg-gradient-to-r from-red-500 to-red-600 py-2 px-4 rounded-t-lg">
          <h3 className="text-white text-sm font-medium">{t('navigation.selectLanguage')}</h3>
        </div>
        <div className="py-1">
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
      </PopoverContent>
    </Popover>
  );
};

export default LanguageSelector;
