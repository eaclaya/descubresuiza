import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "../AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "../ImageWithFallback";
import LanguageSelector from "./LanguageSelector";
import UserMenu from "./UserMenu";
import { useIsMobile } from "@/hooks/use-mobile";
import { useLanguage } from "@/hooks/useLanguage";
import { useTranslation } from "react-i18next";

const SimpleHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
  const { t } = useTranslation('common');

  // Navigation items
  const navItems = [
    { path: "/tours", label: t('navigation.tours') },
    { path: "/servicios", label: t('navigation.services') },
    { path: "/testimonios", label: t('navigation.testimonials') },
    { path: "/faq", label: "FAQ" },
    { path: "/flota", label: t('navigation.fleet') },
    { path: "/contacto", label: t('navigation.contact') }
  ];

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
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

  const isTransparent = isHomePage && !scrolled;
  const textColorClass = isTransparent ? "text-white" : "text-gray-800";
  const hoverTextColorClass = isTransparent ? "hover:text-white/80" : "hover:text-red-600";

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 w-full",
          !isTransparent && "bg-white/95 backdrop-blur-sm shadow-md"
        )} 
        style={{ height: "70px" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" aria-label="Descubre Suiza - Página principal">
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400, damping: 10 }}>
                  <ImageWithFallback 
                    src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                    alt="Logo Descubre Suiza" 
                    className="h-10 w-auto" 
                    fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                  />
                </motion.div>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "font-medium transition-colors duration-200",
                    textColorClass,
                    hoverTextColorClass,
                    location.pathname === item.path && "text-red-600"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            
            {/* Right side elements */}
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-4">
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
              </div>
              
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
                Reservar
              </Button>
              
              {/* Mobile menu button */}
              <button 
                type="button" 
                className={cn(
                  "lg:hidden p-2 rounded-md transition-colors", 
                  textColorClass,
                  isTransparent 
                    ? "hover:bg-white/20" 
                    : "hover:bg-gray-100"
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
      </header>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="fixed inset-0 bg-black/20" onClick={() => setIsMenuOpen(false)} />
            <div className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-xl">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="text-lg font-semibold text-gray-900">Menú</h2>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <nav className="flex-1 px-4 py-6 space-y-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "block text-base font-medium text-gray-900 hover:text-red-600 transition-colors",
                        location.pathname === item.path && "text-red-600"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                
                <div className="p-4 border-t space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Idioma</span>
                    <LanguageSelector 
                      isScrolled={false} 
                      isHomePage={false} 
                      isTransparent={false}
                    />
                  </div>
                  
                  <UserMenu 
                    user={user} 
                    onSignOut={handleSignOut} 
                    onLoginClick={handleLoginClick} 
                    isScrolled={false} 
                    isHomePage={false} 
                    cartItemCount={cartItemCount} 
                    isTransparent={false}
                    minimal={true}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Scroll to top button */}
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

export default SimpleHeader;