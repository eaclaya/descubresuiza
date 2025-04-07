
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import Logo from "../Logo";
import { MainNav } from "./MainNav";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import LanguageSelector from "./LanguageSelector";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";

interface TopNavProps {
  isHomePage?: boolean;
  forceWhite?: boolean;
}

const TopNav = ({ isHomePage = false, forceWhite = false }: TopNavProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user } = useAuth();
  
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 70) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Determine if we should use the white background style
  const useWhiteStyle = forceWhite || scrolled || !isHomePage;

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      useWhiteStyle
        ? "bg-white shadow-md" 
        : "bg-transparent backdrop-blur-sm"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Logo />
            <div className="hidden lg:ml-10 lg:block">
              <MainNav isWhite={!useWhiteStyle} />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden sm:flex",
                useWhiteStyle ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <LanguageSelector 
              currentLanguage={{ code: "es", name: "Español" }}
              languages={[
                { code: "es", name: "Español" },
                { code: "en", name: "English" },
                { code: "de", name: "Deutsch" },
                { code: "fr", name: "Français" }
              ]}
              onLanguageChange={() => {}}
              isScrolled={scrolled}
              isHomePage={isHomePage}
              forceWhite={forceWhite}
            />
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                useWhiteStyle ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            <UserMenu user={user} useWhiteStyle={useWhiteStyle} />
            
            <Button 
              className="bg-red-600 hover:bg-red-700 hidden md:flex"
              size="sm"
            >
              <Link to="/tours" className="text-white">Reservar</Link>
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "md:hidden",
                useWhiteStyle ? "text-gray-700" : "text-white"
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
      
      <SearchBar isOpen={searchOpen} />
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </header>
  );
};

export default TopNav;
