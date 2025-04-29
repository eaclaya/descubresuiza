
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileNav from "@/components/navigation/MobileNav"; // Changed from named import to default import
import { MainNav } from "@/components/MainNav";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { useLanguageStore } from "@/services/languageService";
import LanguageSelector from "@/components/navigation/LanguageSelector";
import { useTranslation } from "@/contexts/TranslationContext";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/" || location.pathname === "/en";
  
  const { languages, currentLanguage, setLanguage } = useLanguageStore();
  const { changeLanguage } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  
  const handleLanguageChange = (lang: { code: string; name: string }) => {
    setLanguage(lang);
    changeLanguage(lang.code);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled || !isHomePage
          ? "bg-white shadow-md py-2"
          : "bg-white/80 backdrop-blur-md py-3"
      )}
    >
      <div className="container px-4 mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" aria-label="Descubre Suiza - Página de inicio">
              <Logo
                className={cn(
                  "h-10 w-auto transition-all duration-300",
                  isScrolled || !isHomePage ? "opacity-100" : "opacity-100"
                )}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:flex-1 md:justify-center">
            <MainNav
              className={cn(
                "mx-6",
                isScrolled || !isHomePage ? "text-gray-800" : "text-gray-800"
              )}
            />
          </div>

          {/* Right Side Menu */}
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <LanguageSelector 
              isScrolled={isScrolled} 
              isHomePage={isHomePage}
              currentLanguage={currentLanguage}
              languages={languages}
              onLanguageChange={handleLanguageChange}
              className="" // Now we can safely pass className
            />

            {/* Secondary Menu */}
            <div className="hidden md:flex">
              <div
                className={cn(
                  "relative group",
                  isScrolled || !isHomePage
                    ? "text-gray-800"
                    : "text-gray-800"
                )}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-medium hover:text-red-600 transition-colors"
                >
                  <span>Acerca de</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                  <Link
                    to="/sobre-nosotros"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sobre Nosotros
                  </Link>
                  <Link
                    to="/testimonios"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Testimonios
                  </Link>
                  <Link
                    to="/servicios"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Nuestros Servicios
                  </Link>
                  <Link
                    to="/faq"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Preguntas Frecuentes
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact button */}
            <div className="hidden md:block">
              <Link to="/contacto">
                <Button variant="default" className="bg-red-600 hover:bg-red-700">
                  Contacto
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={cn(
                "md:hidden flex items-center justify-center rounded-md p-2",
                isScrolled || !isHomePage
                  ? "text-gray-800 hover:bg-gray-100"
                  : "text-gray-800 hover:bg-white/10"
              )}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Abrir menú</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onLoginClick={() => {}}
        onDashboardClick={() => {}}
        onSignOutClick={() => {}}
        user={null}
        currentLanguage={currentLanguage}
        languages={languages}
        onLanguageChange={handleLanguageChange}
      />
    </header>
  );
}
