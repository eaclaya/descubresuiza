
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthContext";
import { AnimatePresence } from "framer-motion";
import { DesktopNav } from "./navigation/DesktopNav";
import MobileNav from "./navigation/MobileNav";
import HeaderLogo from "./navigation/HeaderLogo";
import SearchButton from "./navigation/SearchButton";
import LanguageSelector from "./navigation/LanguageSelector";
import UserMenu from "./navigation/UserMenu";
import SearchBar from "./navigation/SearchBar";
import ScrollToTopButton from "./navigation/ScrollToTopButton";
import ReservationButton from "./navigation/ReservationButton";

const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(languages[0]);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [cartItemCount, setCartItemCount] = useState(0);
  
  const isHomePage = location.pathname === "/";

  // Update cart count from localStorage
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

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);
      setShowScrollTop(offset > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lang: { code: string; name: string }) => {
    setCurrentLanguage(lang);
    console.log(`Idioma cambiado a: ${lang.name}`);
    if (isMenuOpen) setIsMenuOpen(false);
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
    if (isMenuOpen) setIsMenuOpen(false);
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
    if (isMenuOpen) setIsMenuOpen(false);
  };

  const textColorClass = isHomePage && !scrolled ? "text-black" : "text-black";
  const iconColorClass = isHomePage && !scrolled ? "text-black" : "text-black";
  
  const headerBgClass = scrolled 
    ? "bg-white shadow-md" 
    : isHomePage 
      ? "bg-white bg-opacity-95" 
      : "bg-white bg-opacity-95 backdrop-blur-sm";

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          headerBgClass
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <HeaderLogo />
            </div>
            
            {/* Desktop Navigation - center aligned with more space */}
            <div className="flex-grow flex justify-center mx-6 lg:mx-8">
              <DesktopNav 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                navTextColor={textColorClass}
              />
            </div>
            
            {/* Right side actions */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-5">
              <SearchButton 
                onClick={() => setSearchOpen(!searchOpen)} 
                isOpen={searchOpen}
                iconColor={iconColorClass}
              />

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
              
              <ReservationButton />
            </div>
            
            {/* Mobile navigation toggle with more space */}
            <div className="md:hidden flex items-center space-x-4">
              <SearchButton 
                onClick={() => setSearchOpen(!searchOpen)} 
                isOpen={searchOpen}
                iconColor={iconColorClass}
              />
              
              <button 
                type="button" 
                className={cn("p-2 rounded-full transition-colors hover:bg-gray-100/20", 
                  iconColorClass, "hover:text-red-600")} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? (
                  <svg 
                    className={cn("h-6 w-6", iconColorClass)} 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg 
                    className={cn("h-6 w-6", iconColorClass)} 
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
      
      {/* Botón para volver arriba */}
      <ScrollToTopButton isVisible={showScrollTop} />
    </>
  );
};

export default Header;
