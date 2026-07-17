import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Globe } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import ImageWithFallback from "./ImageWithFallback";
import { HeaderContext } from "./Header";

interface HeaderV2Props {
  isDetailPage?: boolean;
}

const HeaderV2: React.FC<HeaderV2Props> = () => {
  const isInsidePage = useContext(HeaderContext);
  if (isInsidePage) {
    return null;
  }

  const { currentLanguage, languages, changeLanguage } = useLanguage();

  const handleLanguageChange = (code: string) => {
    const lang = languages.find(l => l.code === code);
    if (lang) {
      changeLanguage(lang);
    }
  };

  return (
    <header className="w-full fixed top-0 left-0 bg-white/80 backdrop-blur-md z-40 border-b border-neutral-100 h-20">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link to="/v2" className="flex items-center space-x-2 group flex-shrink-0" aria-label="Descubre Suiza - Página principal">
          <img 
            src="/logo.png" 
            alt="Logo Descubre Suiza" 
            className="h-10 w-auto" 
          />
          <span className="font-sans font-bold text-sm tracking-wider text-neutral-800 group-hover:text-red-600 transition-colors whitespace-nowrap">
            Descubre Suiza
          </span>
        </Link>

        {/* Desktop Language Selector */}
        <div className="hidden md:flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          <Globe className="w-4 h-4 text-neutral-400" />
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`hover:text-red-600 transition-colors px-1 ${
                currentLanguage.code === lang.code ? "text-red-600 underline underline-offset-4" : ""
              }`}
            >
              {lang.code.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Mobile Language Selector */}
        <div className="md:hidden flex items-center space-x-2 text-xs font-semibold text-neutral-500">
          <Globe className="w-4 h-4 text-neutral-400" />
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-1 ${currentLanguage.code === lang.code ? "text-red-600 font-bold" : ""}`}
            >
              {lang.code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default HeaderV2;
