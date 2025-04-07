
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";
import { DesktopNav } from "./navigation/DesktopNav";
import MobileNav from "./navigation/MobileNav";
import LanguageSelector from "./navigation/LanguageSelector";
import UserMenu from "./navigation/UserMenu";
import SearchBar from "./navigation/SearchBar";

const languages = [{
  code: 'es',
  name: 'Español'
}, {
  code: 'en',
  name: 'English'
}, {
  code: 'de',
  name: 'Deutsch'
}, {
  code: 'fr',
  name: 'Français'
}, {
  code: 'it',
  name: 'Italiano'
}];

type Language = {
  code: string;
  name: string;
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [cartItemCount, setCartItemCount] = useState(0);
  
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItemCount(cartItems.length);
      } catch (error) {
        console.error("Error al leer el carrito:", error);
        setCartItemCount(0);
      }
    };
    
    updateCartCount();
    
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);
    
    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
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

  const changeLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    console.log(`Idioma cambiado a: ${lang.name}`);
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const handleLoginClick = () => {
    navigate('/login');
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled 
            ? "bg-white shadow-md" 
            : isHomePage 
              ? "bg-transparent" 
              : "bg-white bg-opacity-95 backdrop-blur-sm"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" aria-label="Descubre Suiza - Página principal">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <ImageWithFallback 
                    src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                    alt="Logo Descubre Suiza" 
                    className="h-14 w-auto"
                    fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
                  />
                </motion.div>
              </Link>
            </div>
            
            <DesktopNav 
              isScrolled={scrolled} 
              isHomePage={isHomePage} 
              navTextColor={isHomePage && !scrolled ? "text-black" : "text-black"}
            />
            
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-2 rounded-full transition-colors hover:bg-gray-100/20",
                  isHomePage && !scrolled
                    ? "text-black hover:text-red-600" 
                    : "text-black hover:text-red-600"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className={cn(
                  "h-5 w-5",
                  isHomePage && !scrolled ? "text-black" : "text-black"
                )} />
              </button>

              <LanguageSelector 
                currentLanguage={currentLanguage}
                languages={languages}
                onLanguageChange={changeLanguage}
                isScrolled={scrolled}
                isHomePage={isHomePage}
              />

              <UserMenu 
                user={user}
                onSignOut={handleSignOut}
                onLoginClick={handleLoginClick}
                isScrolled={scrolled}
                isHomePage={isHomePage}
                cartItemCount={cartItemCount}
              />
              
              <Button 
                className="bg-red-600 text-white hover:bg-red-700 font-medium px-6"
                onClick={() => navigate('/tours')}
              >
                Reservar ahora
              </Button>
            </div>
            
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "mr-4 p-2 rounded-full transition-colors hover:bg-gray-100/20",
                  isHomePage && !scrolled
                    ? "text-black hover:text-red-600" 
                    : "text-black hover:text-red-600"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className={cn(
                  "h-5 w-5",
                  isHomePage && !scrolled ? "text-black" : "text-black"
                )} />
              </button>
              
              <button 
                type="button" 
                className={cn(
                  "p-2 rounded-full transition-colors hover:bg-gray-100/20",
                  isHomePage && !scrolled
                    ? "text-black hover:text-red-600" 
                    : "text-black hover:text-red-600"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? (
                  <svg 
                    className={cn(
                      "h-6 w-6", 
                      isHomePage && !scrolled ? "text-black" : "text-black"
                    )} 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg 
                    className={cn(
                      "h-6 w-6", 
                      isHomePage && !scrolled ? "text-black" : "text-black"
                    )} 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        
        <AnimatePresence>
          {searchOpen && <SearchBar isOpen={searchOpen} />}
        </AnimatePresence>
        
        <AnimatePresence>
          {isMenuOpen && (
            <MobileNav 
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              onLoginClick={handleLoginClick}
              onDashboardClick={handleDashboardClick}
              onSignOutClick={handleSignOut}
              user={user}
              currentLanguage={currentLanguage}
              languages={languages}
              onLanguageChange={changeLanguage}
              cartItemCount={cartItemCount}
            />
          )}
        </AnimatePresence>
      </header>

      <div className="h-20"></div>
    </>
  );
};

export default Header;

