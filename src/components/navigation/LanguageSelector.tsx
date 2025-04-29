
import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useNavigate, useLocation } from 'react-router-dom';
import { translatePath } from '@/services/languageService';

interface LanguageSelectorProps {
  isScrolled: boolean;
  isHomePage: boolean;
  currentLanguage: { code: string; name: string };
  languages: { code: string; name: string }[];
  onLanguageChange: (lang: { code: string; name: string }) => void;
  className?: string; // Added className prop
}

const LanguageSelector = ({
  isScrolled,
  isHomePage,
  currentLanguage,
  languages,
  onLanguageChange,
  className // Added className to component props
}: LanguageSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (lang: { code: string; name: string }) => {
    onLanguageChange(lang);
    
    const newPath = translatePath(location.pathname, lang.code);
    navigate(newPath);
    
    setIsOpen(false);
  };

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "flex items-center gap-1",
          isScrolled || !isHomePage ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{currentLanguage.name}</span>
        <ChevronDown className="h-4 w-4" />
      </Button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 rounded-md bg-white shadow-lg py-1 z-50">
          {languages.map((language) => (
            <button
              key={language.code}
              className={cn(
                "block w-full text-left px-4 py-2 text-sm hover:bg-gray-100",
                currentLanguage.code === language.code
                  ? "text-red-600 font-medium"
                  : "text-gray-700"
              )}
              onClick={() => handleLanguageChange(language)}
            >
              {language.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
