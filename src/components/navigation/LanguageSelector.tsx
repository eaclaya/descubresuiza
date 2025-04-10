
import { useState } from "react";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface LanguageItem {
  code: string;
  name: string;
}

interface LanguageSelectorProps {
  currentLanguage: LanguageItem;
  languages: LanguageItem[];
  onLanguageChange: (lang: LanguageItem) => void;
  isScrolled?: boolean;
  isHomePage?: boolean;
}

const LanguageSelector = ({
  currentLanguage,
  languages,
  onLanguageChange,
  isScrolled,
  isHomePage
}: LanguageSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const iconColorClass = isHomePage && !isScrolled ? "text-black" : "text-black";

  return (
    <div className="relative">
      <button 
        className={cn(
          "flex items-center p-2 rounded-full transition-colors hover:bg-gray-100/20",
          iconColorClass, "hover:text-red-600"
        )}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Seleccionar idioma"
      >
        <Globe className={cn("h-5 w-5 mr-1", iconColorClass)} />
        <span className={cn("text-sm font-medium", iconColorClass)}>
          {currentLanguage.code.toUpperCase()}
        </span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-1 w-36 bg-white rounded-md shadow-lg py-1 z-50"
            onMouseLeave={() => setIsOpen(false)}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={cn(
                  "flex items-center w-full px-4 py-2 text-sm text-left",
                  currentLanguage.code === lang.code 
                    ? "bg-red-50 text-red-600 font-medium" 
                    : "text-gray-700 hover:bg-gray-100"
                )}
                onClick={() => {
                  onLanguageChange(lang);
                  setIsOpen(false);
                }}
              >
                {lang.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;
