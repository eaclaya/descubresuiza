
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "./AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";
import { DesktopNav } from "./navigation/DesktopNav";
import MobileNav from "./navigation/MobileNav";
import LanguageSelector from "./navigation/LanguageSelector";
import UserMenu from "./navigation/UserMenu";
import SearchBar from "./navigation/SearchBar";
import { ScrollToTopButton } from "./navigation/ScrollToTopButton";
import { useScrollState } from "@/hooks/useScrollState";
import { useCartState } from "@/hooks/useCartState";
import { useLanguage } from "@/hooks/useLanguage";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { currentLanguage, languages, changeLanguage } = useLanguage();
  const { scrolled, showScrollTop, scrollProgress, scrollToTop } = useScrollState();
  const { cartItemCount } = useCartState();
  
  // Improved homepage detection
  const isHomePage = location.pathname === "/" || 
                     location.pathname === `/${currentLanguage.code}` ||
                     location.pathname === "/es" ||
                     location.pathname === "/en";

  // Prevent body scroll when mobile menu is open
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

  // Close menus on route change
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
    setIsMenuOpen(false);
  };

  // Fixed transparency logic - true transparency on homepage when not scrolled
  const isTransparent = isHomePage && !scrolled;
  
  // Dynamic header classes with improved glassmorphism
  const headerClasses = cn(
    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out h-20",
    isTransparent 
      ? "bg-transparent backdrop-blur-none shadow-none border-transparent" 
      : "bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200/30"
  );

  // Improved color logic for better contrast
  const getTextColor = () => {
    if (isTransparent) return "text-white drop-shadow-lg";
    return "text-gray-900";
  };

  const getIconColor = () => {
    if (isTransparent) return "text-white drop-shadow-lg";
    return "text-gray-700";
  };

  return (
    <>
      <motion.header 
        className={headerClasses}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Progress bar - only show when scrolled */}
        {scrolled && (
          <motion.div 
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-500 via-red-600 to-red-700 transition-all duration-300 shadow-sm"
            style={{ width: `${scrollProgress}%` }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <motion.div 
              className="flex-shrink-0 z-10"
              whileHover={{ scale: 1.05 }} 
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <Link to="/" className="flex items-center group">
                <ImageWithFallback 
                  src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
                  alt="Logo Descubre Suiza" 
                  className={cn(
                    "h-12 w-auto transition-all duration-500 group-hover:brightness-110",
                    isTransparent ? "filter drop-shadow-lg" : ""
                  )}
                  fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                />
              </Link>
            </motion.div>
            
            {/* Desktop Navigation - Now using DesktopNav with subcategories */}
            <div className="hidden xl:flex-grow xl:flex xl:justify-center xl:mx-8">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="relative"
              >
                {/* Enhanced glassmorphism background only when transparent */}
                {isTransparent && (
                  <div className="absolute inset-0 bg-black/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-lg" />
                )}
                <DesktopNav 
                  className="relative z-10 px-4 py-2"
                  isScrolled={scrolled}
                  isHomePage={isHomePage}
                  navTextColor={getTextColor()}
                />
              </motion.div>
            </div>
            
            {/* Desktop Controls */}
            <motion.div 
              className="hidden xl:flex items-center space-x-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {/* Search Button */}
              <motion.button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-3 rounded-full transition-all duration-300 group relative overflow-hidden", 
                  getIconColor(),
                  isTransparent 
                    ? "hover:bg-white/20 hover:backdrop-blur-md hover:shadow-lg" 
                    : "hover:bg-gray-100 hover:text-red-600"
                )} 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="h-5 w-5 transition-transform group-hover:scale-110" />
              </motion.button>
              
              {/* Language Selector */}
              <LanguageSelector 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
              />
              
              {/* User Menu */}
              <UserMenu 
                user={user} 
                onSignOut={handleSignOut} 
                onLoginClick={handleLoginClick} 
                isScrolled={scrolled} 
                isHomePage={isHomePage} 
                cartItemCount={cartItemCount} 
              />
              
              {/* Enhanced CTA Button */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  className={cn(
                    "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-8 py-3 text-sm shadow-xl hover:shadow-2xl transition-all duration-500 rounded-full",
                    "border border-red-500/20 backdrop-blur-sm relative overflow-hidden group",
                    isTransparent && "shadow-2xl drop-shadow-lg"
                  )}
                  onClick={() => navigate('/tours')} 
                  size="sm"
                >
                  <span className="relative z-10">Reservar Ahora</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </motion.div>
            </motion.div>
            
            {/* Mobile Controls */}
            <motion.div 
              className="flex items-center space-x-3 xl:hidden"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {/* Mobile Search */}
              <motion.button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "p-2.5 rounded-full transition-all duration-300", 
                  getIconColor(),
                  isTransparent 
                    ? "hover:bg-white/20 hover:backdrop-blur-md" 
                    : "hover:bg-gray-100"
                )} 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="h-5 w-5" />
              </motion.button>
              
              {/* Mobile Menu Button */}
              <motion.button 
                type="button" 
                className={cn(
                  "p-2.5 rounded-full transition-all duration-300 relative overflow-hidden", 
                  getIconColor(),
                  isTransparent 
                    ? "hover:bg-white/20 hover:backdrop-blur-md" 
                    : "hover:bg-gray-100"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={isMenuOpen ? "open" : "closed"}
                  variants={{
                    open: { rotate: 180 },
                    closed: { rotate: 0 }
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  {isMenuOpen ? (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </motion.div>
              </motion.button>
            </motion.div>
          </div>
        </div>
        
        {/* Enhanced Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="border-t border-gray-200/30"
            >
              <SearchBar isOpen={searchOpen} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      
      {/* Mobile Menu */}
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
      
      {/* Scroll to Top Button */}
      <ScrollToTopButton 
        show={showScrollTop}
        scrollProgress={scrollProgress}
        onClick={scrollToTop}
      />
    </>
  );
};

export default Header;
