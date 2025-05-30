
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "./AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";
import { DesktopNav } from "./navigation/DesktopNav";
import MobileNav from "./navigation/MobileNav";
import LanguageSelector from "./navigation/LanguageSelector";
import UserMenu from "./navigation/UserMenu";
import SearchBar from "./navigation/SearchBar";
import { useIsMobile } from "@/hooks/use-mobile";
import { TopNav } from "./navigation/TopNav";
import { useLanguage } from "@/hooks/useLanguage";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [cartItemCount, setCartItemCount] = useState(0);
  const isMobile = useIsMobile();
  const isHomePage = location.pathname === "/";
  const { currentLanguage, languages, changeLanguage } = useLanguage();

  // Evitar scroll cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    };
  }, [isMenuOpen]);

  // Actualizar contador del carrito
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

  // Control de scroll mejorado
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(offset / totalHeight, 1);
      
      setScrollProgress(progress * 100);
      
      // Scroll más sensible para mejor detección
      if (offset > 5) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (offset > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Ejecutar inmediatamente
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Cerrar menús al cambiar de página
  useEffect(() => {
    setIsMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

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

  // Configuración de colores y estilos mejorados
  const isTransparent = !scrolled && isHomePage;
  
  // Colores dinámicos basados en el estado
  const textColorClass = isTransparent ? "text-white" : "text-gray-900";
  const iconColorClass = isTransparent ? "text-white" : "text-gray-700";
  
  // Header background mejorado con glassmorphism
  const headerBgClass = isTransparent 
    ? "bg-transparent" 
    : scrolled 
      ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 border-b border-white/20" 
      : "bg-white/90 backdrop-blur-sm";

  return (
    <>
      <motion.header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out w-full",
          headerBgClass
        )} 
        style={{ height: "80px" }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Barra de progreso de scroll sutil */}
        <div 
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo mejorado */}
            <motion.div 
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }} 
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <Link to="/" className="flex items-center group" aria-label="Descubre Suiza - Página principal">
                <ImageWithFallback 
                  src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                  alt="Logo Descubre Suiza" 
                  className="h-10 w-auto transition-all duration-300 group-hover:brightness-110" 
                  fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                />
              </Link>
            </motion.div>
            
            {/* Navegación desktop mejorada */}
            <div className={cn("hidden xl:flex-grow xl:flex xl:justify-center xl:mx-4")}>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <DesktopNav 
                  isScrolled={scrolled} 
                  isHomePage={isHomePage} 
                  navTextColor={textColorClass} 
                />
              </motion.div>
            </div>
            
            {/* Navegación mediana */}
            <div className={cn("hidden md:flex lg:flex xl:hidden flex-grow justify-center")}>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <TopNav />
              </motion.div>
            </div>
            
            {/* Controles desktop mejorados */}
            <motion.div 
              className={cn("hidden xl:flex items-center space-x-3")}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <motion.button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-2 rounded-full transition-all duration-300 hover:scale-110", 
                  iconColorClass,
                  isTransparent 
                    ? "hover:bg-white/10 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="h-5 w-5" />
              </motion.button>
              
              <LanguageSelector 
                isScrolled={!isTransparent} 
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
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium px-6 py-2 text-sm shadow-lg hover:shadow-xl transition-all duration-300" 
                  onClick={() => navigate('/tours')} 
                  size="sm"
                >
                  Reservar
                </Button>
              </motion.div>
            </motion.div>
            
            {/* Controles para pantallas medianas */}
            <motion.div 
              className={cn("hidden md:flex lg:flex xl:hidden items-center space-x-2")}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <LanguageSelector 
                isScrolled={!isTransparent} 
                isHomePage={isHomePage} 
              />
              
              <motion.button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-2 rounded-full transition-all duration-300", 
                  iconColorClass,
                  isTransparent 
                    ? "hover:bg-white/10 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="h-5 w-5" />
              </motion.button>
              
              <UserMenu 
                user={user} 
                onSignOut={handleSignOut} 
                onLoginClick={handleLoginClick} 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                cartItemCount={cartItemCount} 
                minimal={true}
              />
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium px-4 py-2 text-sm shadow-lg" 
                  onClick={() => navigate('/tours')} 
                  size="sm"
                >
                  Reservar
                </Button>
              </motion.div>
            </motion.div>
            
            {/* Controles móviles mejorados */}
            <motion.div 
              className={cn("flex items-center space-x-3 md:hidden")}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <motion.button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-2 rounded-full transition-all duration-300", 
                  iconColorClass,
                  isTransparent 
                    ? "hover:bg-white/10 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="h-5 w-5" />
              </motion.button>
              
              <motion.button 
                type="button" 
                className={cn(
                  "p-2 rounded-full transition-all duration-300", 
                  iconColorClass,
                  isTransparent 
                    ? "hover:bg-white/10 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                <motion.div
                  animate={isMenuOpen ? "open" : "closed"}
                  variants={{
                    open: { rotate: 180 },
                    closed: { rotate: 0 }
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </motion.div>
              </motion.button>
            </motion.div>
          </div>
        </div>
        
        {/* Barra de búsqueda mejorada */}
        <div className="absolute w-full">
          <AnimatePresence>
            {searchOpen && <SearchBar isOpen={searchOpen} />}
          </AnimatePresence>
        </div>
      </motion.header>
      
      {/* Menú móvil mejorado */}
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
      
      {/* Botón scroll to top mejorado */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.8 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 20, scale: 0.8 }} 
            transition={{ duration: 0.3 }} 
            className="fixed bottom-6 right-6 z-30 flex flex-col items-center"
          >
            <div className="relative w-12 h-12">
              <svg 
                className="w-12 h-12 absolute transform -rotate-90" 
                viewBox="0 0 36 36"
              >
                <circle 
                  className="stroke-current text-gray-300" 
                  strokeWidth="2" 
                  fill="transparent" 
                  r="16" 
                  cx="18" 
                  cy="18"
                />
                <circle 
                  className="stroke-current text-red-500" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeDasharray={`${scrollProgress}, 100`} 
                  fill="transparent" 
                  r="16" 
                  cx="18" 
                  cy="18"
                />
              </svg>
              <motion.button
                className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full shadow-xl hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-red-500 flex items-center justify-center transition-all duration-300"
                onClick={scrollToTop} 
                style={{ width: "calc(100% - 4px)", height: "calc(100% - 4px)", margin: "2px" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronUp size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
