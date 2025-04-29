
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe, Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Language = {
  code: string;
  name: string;
};

type LanguageSelectorProps = {
  currentLanguage: Language;
  languages: Language[];
  onLanguageChange: (language: Language) => void;
  isScrolled?: boolean;
  isHomePage?: boolean;
  minimal?: boolean;
};

const LanguageSelector = ({
  currentLanguage,
  languages,
  onLanguageChange,
  isScrolled = false,
  isHomePage = false,
  minimal = false
}: LanguageSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const textColorClass = isHomePage && !isScrolled ? "text-black" : "text-black";
  
  if (minimal) {
    return (
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          className={cn("p-0.5 rounded-full transition-colors hover:bg-gray-100", textColorClass)}
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <Globe className="h-5 w-5" />
        </Button>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50"
              role="listbox"
            >
              {languages.map((language) => (
                <button
                  key={language.code}
                  className={cn(
                    "flex items-center w-full text-left px-4 py-2 text-sm",
                    language.code === currentLanguage.code ? "text-red-600 bg-gray-50" : "text-gray-700 hover:bg-gray-100"
                  )}
                  role="option"
                  aria-selected={language.code === currentLanguage.code}
                  onClick={() => {
                    onLanguageChange(language);
                    setIsOpen(false);
                  }}
                >
                  <span className="flex-1">{language.name}</span>
                  {language.code === currentLanguage.code && <Check className="h-4 w-4" />}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
  
  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className={cn("flex items-center gap-1", textColorClass)}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <Globe className="h-5 w-5" />
        <span className="hidden md:inline">{currentLanguage.name}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
      </Button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50"
            role="listbox"
          >
            {languages.map((language) => (
              <button
                key={language.code}
                className={cn(
                  "flex items-center w-full text-left px-4 py-2 text-sm",
                  language.code === currentLanguage.code ? "text-red-600 bg-gray-50" : "text-gray-700 hover:bg-gray-100"
                )}
                role="option"
                aria-selected={language.code === currentLanguage.code}
                onClick={() => {
                  onLanguageChange(language);
                  setIsOpen(false);
                }}
              >
                <span className="flex-1">{language.name}</span>
                {language.code === currentLanguage.code && <Check className="h-4 w-4" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;
