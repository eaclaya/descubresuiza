
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import MobileNav from "@/components/navigation/MobileNav";
import LanguageSelector from "@/components/navigation/LanguageSelector";
import SearchBar from "@/components/navigation/SearchBar";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  
  // Available languages
  const languages = [
    { code: "es", name: "Español" },
    { code: "en", name: "English" },
    { code: "de", name: "Deutsch" },
    { code: "fr", name: "Français" }
  ];
  const [currentLanguage, setCurrentLanguage] = useState(languages[0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);
  
  const handleLanguageChange = (lang: { code: string; name: string }) => {
    setCurrentLanguage(lang);
    // Here you would typically implement language switching logic
    console.log(`Switching language to: ${lang.code}`);
  };
  
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    setIsMobileMenuOpen(false);
  };
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsSearchOpen(false);
  };
  
  // Determine text color based on page and scroll position
  const textColorClass = isHomePage && !isScrolled ? "text-white" : "text-black";
  
  return (
    <header 
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white shadow-md" : isHomePage ? "bg-transparent" : "bg-white"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center mr-8">
              <img 
                src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                alt="Descubre Suiza Logo" 
                className="h-14 w-auto"
              />
            </Link>
            
            <DesktopNav 
              className="hidden lg:flex" 
              isScrolled={isScrolled} 
              isHomePage={isHomePage}
              navTextColor={textColorClass}
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <LanguageSelector
              currentLanguage={currentLanguage}
              languages={languages}
              onLanguageChange={handleLanguageChange}
              isScrolled={isScrolled}
              isHomePage={isHomePage}
            />

            <Button
              variant="ghost"
              size="icon"
              aria-label="Buscar"
              onClick={toggleSearch}
              className={cn(
                "transition-colors",
                isScrolled || !isHomePage ? "text-black hover:text-red-600" : "text-white hover:text-red-100"
              )}
            >
              {isSearchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </Button>
            
            <Link to="/carrito">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Carrito de compra"
                className={cn(
                  "transition-colors",
                  isScrolled || !isHomePage ? "text-black hover:text-red-600" : "text-white hover:text-red-100"
                )}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-600 rounded-full text-white text-xs flex items-center justify-center">
                  0
                </span>
              </Button>
            </Link>
            
            <Button
              variant="ghost"
              size="icon"
              aria-label="Menu móvil"
              onClick={toggleMobileMenu}
              className={cn(
                "lg:hidden transition-colors",
                isScrolled || !isHomePage ? "text-black hover:text-red-600" : "text-white hover:text-red-100"
              )}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
      
      {isSearchOpen && <SearchBar isOpen={isSearchOpen} />}
      
      {isMobileMenuOpen && <MobileNav />}
    </header>
  );
};

export default Header;
