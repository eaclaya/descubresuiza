
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";
import { DesktopNav } from "./navigation/DesktopNav";
import MobileNav from "./navigation/MobileNav";
import LanguageSelector from "./navigation/LanguageSelector";
import UserMenu from "./navigation/UserMenu";
import SearchBar from "./navigation/SearchBar";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [cartItemCount, setCartItemCount] = useState(0);
  const isMobile = useIsMobile();
  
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
      
      // Show/hide scroll to top button
      if (offset > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Cerrar menús cuando cambiemos de página
  useEffect(() => {
    setIsMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const textColorClass = isHomePage && !scrolled ? "text-black" : "text-black";
  const iconColorClass = isHomePage && !scrolled ? "text-black" : "text-black";
  
  const headerBgClass = scrolled 
    ? "bg-white shadow-md" 
    : isHomePage 
      ? "bg-transparent" 
      : "bg-white bg-opacity-95 backdrop-blur-sm";

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full",
          headerBgClass
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" aria-label="Descubre Suiza - Página principal">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <ImageWithFallback 
                    src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                    alt="Logo Descubre Suiza" 
                    className="h-12 w-auto"
                    fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
                  />
                </motion.div>
              </Link>
            </div>
            
            {/* Desktop Navigation - solo visible en pantallas muy grandes (xl) */}
            <div className={cn(
              "flex-grow flex justify-center",
              isMobile ? "hidden" : "mx-4 lg:mx-6"
            )}>
              <DesktopNav 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                navTextColor={textColorClass}
              />
            </div>
            
            {/* Right side actions - adaptado para mostrar menos elementos en pantallas medianas */}
            <div className={cn(
              "flex items-center space-x-2 lg:space-x-4",
              isMobile ? "hidden" : "hidden xl:flex" // Solo visible en pantallas xl o mayores
            )}>
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-1.5 rounded-full transition-colors hover:bg-gray-100",
                  iconColorClass, "hover:text-red-600"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className={cn("h-5 w-5", iconColorClass)} />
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
                className="bg-red-600 hover:bg-red-700 text-white font-medium px-4"
                onClick={() => navigate('/tours')}
                size="sm"
              >
                Reservar
              </Button>
            </div>
            
            {/* Mobile navigation toggle - ahora visible en pantallas medianas también */}
            <div className={cn(
              "flex items-center space-x-3",
              isMobile ? "" : "xl:hidden" // Visible hasta pantallas xl
            )}>
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn("p-1.5 rounded-full transition-colors hover:bg-gray-100/20", 
                  iconColorClass, "hover:text-red-600")} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className={cn("h-5 w-5", iconColorClass)} />
              </button>
              
              <button 
                type="button" 
                className={cn("p-1.5 rounded-full transition-colors hover:bg-gray-100/20", 
                  iconColorClass, "hover:text-red-600")} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? (
                  <svg 
                    className={cn("h-5 w-5", iconColorClass)} 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg 
                    className={cn("h-5 w-5", iconColorClass)} 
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
        
        {/* Search Bar - fixed position below header */}
        <div className="absolute w-full">
          <AnimatePresence>
            {searchOpen && <SearchBar isOpen={searchOpen} />}
          </AnimatePresence>
        </div>
        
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

      {/* Espacio para que el contenido no quede debajo del header */}
      <div className="h-20"></div>
      
      {/* Botón para volver arriba */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 bg-red-600 text-white p-3 rounded-full shadow-lg z-40 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            onClick={scrollToTop}
            aria-label="Volver arriba"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
