import { useState, useEffect, createContext, useContext } from "react";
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
import { useTranslation } from "react-i18next";
import HeaderV2 from "./HeaderV2";

export const HeaderContext = createContext<boolean>(false);

const languages = [
  { code: 'es', name: 'Español' }, 
  { code: 'en', name: 'English' }
];

type Language = {
  code: string;
  name: string;
};

const Header = () => {
  const isInsidePage = useContext(HeaderContext);
  if (isInsidePage) {
    return null;
  }

  const location = useLocation();
  const isV2OrV3 = location.pathname === '/' || location.pathname.startsWith('/v2') || location.pathname.startsWith('/v3') || location.pathname.startsWith('/tours');
  if (isV2OrV3) {
    return <HeaderV2 />;
  }

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [cartItemCount, setCartItemCount] = useState(0);
  const isMobile = useIsMobile();
  const isHomePage = location.pathname === "/";
  const { currentLanguage, languages, changeLanguage } = useLanguage();
  const { t } = useTranslation();

  // Evitar scroll cuando el menú está abierto y aplicar a body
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
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(offset / totalHeight, 1);
      
      setScrollProgress(progress * 100);
      
      if (offset > 50) {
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
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Lógica de transparencia - transparencia completa en home cuando no hay scroll
  const isTransparent = isHomePage && !scrolled;
  const textColorClass = isTransparent ? "text-white" : "text-black";
  const iconColorClass = isTransparent ? "text-white" : "text-black";

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 w-full py-2",
          !isTransparent && "bg-white/95 backdrop-blur-sm shadow-md"
        )} 
        style={{
          height: "80px",
          backgroundColor: isTransparent ? 'transparent' : undefined,
          background: isTransparent ? 'none' : undefined
        }}
      >
        <div 
          className="container mx-auto px-4 sm:px-6 lg:px-8 h-full"
          style={{
            backgroundColor: isTransparent ? 'transparent' : undefined,
            background: isTransparent ? 'none' : undefined
          }}
        >
          <div 
            className="flex justify-between items-center h-full"
            style={{
              backgroundColor: isTransparent ? 'transparent' : undefined,
              background: isTransparent ? 'none' : undefined
            }}
          >
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" aria-label="Descubre Suiza - Página principal">
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }}>
                  <ImageWithFallback 
                    src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                    alt="Logo Descubre Suiza" 
                    className="h-10 w-auto" 
                    fallbackSrc="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                  />
                </motion.div>
              </Link>
            </div>
            
            {/* Nav para pantalla grande (xl) */}
            <div className={cn("hidden xl:flex-grow xl:flex xl:justify-center", isMobile ? "hidden" : "xl:mx-4")}>
              <DesktopNav isScrolled={scrolled} isHomePage={isHomePage} navTextColor={textColorClass} isTransparent={isTransparent} />
            </div>
            
            {/* Nav para pantalla mediana (md a lg) - Elementos principales */}
            <div className={cn("hidden md:flex lg:flex xl:hidden flex-grow justify-center")}>
              <TopNav isTransparent={isTransparent} />
            </div>
            
            <div className={cn("hidden xl:flex items-center space-x-2 lg:space-x-4")}>
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-0.5 rounded-full transition-colors", 
                  iconColorClass, 
                  isTransparent 
                    ? "hover:bg-white/20 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                aria-label={searchOpen ? t('common.closeSearch', 'Cerrar búsqueda') : t('common.search', 'Buscar')} 
                aria-expanded={searchOpen}
              >
                <Search className={cn("h-5 w-5", iconColorClass)} />
              </button>
              <LanguageSelector 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                isTransparent={isTransparent}
              />
              
              <UserMenu 
                user={user} 
                onSignOut={handleSignOut} 
                onLoginClick={handleLoginClick} 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                cartItemCount={cartItemCount} 
                isTransparent={isTransparent}
              />
              
              <Button 
                className={cn(
                  "font-medium px-4 py-2 text-sm transition-all duration-300",
                  isTransparent
                    ? "bg-transparent border-2 border-white text-white hover:bg-white hover:text-red-600"
                    : "bg-red-600 hover:bg-red-700 text-white"
                )}
                onClick={() => navigate('/tours')} 
                size="sm"
              >
                {t('navigation.book', 'Reservar')}
              </Button>
            </div>
            
            {/* Iconos para pantallas md-lg */}
            <div className={cn("hidden md:flex lg:flex xl:hidden items-center space-x-2")}>
              <LanguageSelector 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                isTransparent={isTransparent}
              />
              
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-0.5 rounded-full transition-colors", 
                  iconColorClass, 
                  isTransparent 
                    ? "hover:bg-white/20 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                aria-label={searchOpen ? t('common.closeSearch', 'Cerrar búsqueda') : t('common.search', 'Buscar')} 
                aria-expanded={searchOpen}
              >
                <Search className={cn("h-5 w-5", iconColorClass)} />
              </button>
              
              <UserMenu 
                user={user} 
                onSignOut={handleSignOut} 
                onLoginClick={handleLoginClick} 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                cartItemCount={cartItemCount} 
                minimal={true}
                isTransparent={isTransparent}
              />
              
              <Button 
                className={cn(
                  "font-medium px-4 py-2 text-sm transition-all duration-300",
                  isTransparent
                    ? "bg-transparent border-2 border-white text-white hover:bg-white hover:text-red-600"
                    : "bg-red-600 hover:bg-red-700 text-white"
                )}
                onClick={() => navigate('/tours')} 
                size="sm"
              >
                {t('navigation.book', 'Reservar')}
              </Button>
              
              <button 
                type="button" 
                className={cn(
                  "md:hidden lg:flex p-0.5 rounded-full transition-colors", 
                  iconColorClass, 
                  isTransparent 
                    ? "hover:bg-white/20 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? (
                  <svg className={cn("h-5 w-5", iconColorClass)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className={cn("h-5 w-5", iconColorClass)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
            
            {/* Botones para móvil */}
            <div className={cn("flex items-center space-x-3 md:hidden")}>
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-0.5 rounded-full transition-colors", 
                  iconColorClass, 
                  isTransparent 
                    ? "hover:bg-white/20 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                aria-label={searchOpen ? t('common.closeSearch', 'Cerrar búsqueda') : t('common.search', 'Buscar')} 
                aria-expanded={searchOpen}
              >
                <Search className={cn("h-5 w-5", iconColorClass)} />
              </button>
              
              <button 
                type="button" 
                className={cn(
                  "p-0.5 rounded-full transition-colors", 
                  iconColorClass, 
                  isTransparent 
                    ? "hover:bg-white/20 hover:text-white" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? (
                  <svg className={cn("h-5 w-5", iconColorClass)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className={cn("h-5 w-5", iconColorClass)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute w-full">
          <AnimatePresence>
            {searchOpen && <SearchBar isOpen={searchOpen} />}
          </AnimatePresence>
        </div>
      </header>
      
      <AnimatePresence>
        {isMenuOpen && (
          <MobileNav 
            isOpen={isMenuOpen} 
            onClose={() => setIsMenuOpen(false)} 
            onLoginClick={handleLoginClick} 
            onDashboardClick={() => navigate('/dashboard')} 
            onSignOutClick={handleSignOut} 
            user={user} 
            currentLanguage={currentLanguage} 
            languages={languages} 
            onLanguageChange={changeLanguage} 
            cartItemCount={cartItemCount} 
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {showScrollTop && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: 20 }} 
            transition={{ duration: 0.3 }} 
            className="fixed bottom-6 right-6 z-30 flex flex-col items-center"
          >
            <div className="relative w-12 h-12">
              <svg 
                className="w-12 h-12 absolute" 
                viewBox="0 0 36 36"
              >
                <circle 
                  className="stroke-current text-gray-300" 
                  strokeWidth="3" 
                  fill="transparent" 
                  r="16" 
                  cx="18" 
                  cy="18"
                />
                <circle 
                  className="stroke-current text-sky-500" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeDasharray={`${scrollProgress}, 100`} 
                  fill="transparent" 
                  r="16" 
                  cx="18" 
                  cy="18" 
                  transform="rotate(-90 18 18)"
                />
              </svg>
              <button
                className="absolute top-0 left-0 right-0 bottom-0 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-sky-500 flex items-center justify-center"
                onClick={scrollToTop} 
                aria-label="Volver arriba"
                style={{ width: "calc(100% - 6px)", height: "calc(100% - 6px)", margin: "3px" }}
              >
                <ChevronUp size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
