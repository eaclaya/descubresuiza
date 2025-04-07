
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";
import DesktopNav from "./navigation/DesktopNav";
import MobileNav from "./navigation/MobileNav";
import LanguageSelector from "./navigation/LanguageSelector";
import UserMenu from "./navigation/UserMenu";
import SearchBar from "./navigation/SearchBar";

// Idiomas disponibles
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

// Tipo para idioma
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

  // Obtener elementos del carrito del localStorage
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
    
    // Actualizar al montar el componente
    updateCartCount();
    
    // Configurar un listener para el evento storage para detectar cambios en el localStorage
    window.addEventListener('storage', updateCartCount);
    
    // Evento personalizado para actualizaciones del carrito desde otros componentes
    window.addEventListener('cartUpdated', updateCartCount);
    
    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  // Controlar el efecto de scroll para la transparencia del header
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

  // Cambiar idioma
  const changeLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    // Aquí implementaríamos la lógica real de traducción
    console.log(`Idioma cambiado a: ${lang.name}`);
    // Cerrar el menú móvil si está abierto
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  // Manejar el cierre de sesión
  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  // Manejar navegación al login
  const handleLoginClick = () => {
    navigate('/login');
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  // Manejar navegación al dashboard
  const handleDashboardClick = () => {
    navigate('/dashboard');
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Header principal con navegación */}
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled 
            ? "bg-white shadow-md" 
            : isHomePage 
              ? "bg-black/40 backdrop-blur-sm" // Aumentado el nivel de opacidad para mejor contraste
              : "bg-white bg-opacity-95 backdrop-blur-sm" // Aumentado la opacidad para mejor contraste
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20"> {/* Aumentado el height para dar más espacio */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" aria-label="Descubre Suiza - Página principal">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <ImageWithFallback 
                    src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                    alt="Logo Descubre Suiza" 
                    className="h-14 w-auto" // Aumentado el tamaño para mejor visibilidad
                    fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
                  />
                </motion.div>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <DesktopNav isScrolled={scrolled} isHomePage={isHomePage} />
            
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-2 rounded-full transition-colors hover:bg-gray-100/20", // Añadido padding y hover background
                  scrolled || !isHomePage
                    ? "text-gray-700 hover:text-red-600" 
                    : "text-white hover:text-white"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Language selector component */}
              <LanguageSelector 
                currentLanguage={currentLanguage}
                languages={languages}
                onLanguageChange={changeLanguage}
                isScrolled={scrolled}
                isHomePage={isHomePage}
              />

              {/* User menu component with cart */}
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
            
            {/* Menú móvil */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "mr-4 p-2 rounded-full transition-colors hover:bg-gray-100/20", // Añadido padding y hover
                  scrolled || !isHomePage
                    ? "text-gray-700 hover:text-red-600" 
                    : "text-white hover:text-white"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className="h-5 w-5" />
              </button>
              
              <button 
                type="button" 
                className={cn(
                  "p-2 rounded-full transition-colors hover:bg-gray-100/20", // Añadido padding y hover
                  scrolled || !isHomePage
                    ? "text-gray-700 hover:text-red-600" 
                    : "text-white hover:text-white"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? (
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Search bar component */}
        <AnimatePresence>
          {searchOpen && <SearchBar isOpen={searchOpen} />}
        </AnimatePresence>
        
        {/* Mobile navigation component */}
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
      <div className="h-20"></div> {/* Aumentado para mantener coherencia con el header más alto */}
    </>
  );
};

export default Header;
