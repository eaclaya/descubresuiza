import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { MainNav } from "./MainNav";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import LanguageSelector from "./navigation/LanguageSelector";
import { useTranslation } from "@/contexts/TranslationContext";
import { useLanguageStore } from "@/services/languageService";

const TopNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { t } = useTranslation();
  const { languages, currentLanguage, setLanguage } = useLanguageStore();
  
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

  const handleSignOut = async () => {
    try {
      await signOut();
      window.location.href = '/';
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const handleLanguageChange = (lang: { code: string; name: string }) => {
    setLanguage(lang);
  };

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled 
        ? "bg-white shadow-md" 
        : "bg-black/20 backdrop-blur-sm"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Logo />
            <div className="hidden lg:ml-10 lg:block">
              <MainNav className={scrolled ? "text-gray-700" : "text-white"} />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden sm:flex",
                scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label={t("navigation.search")}
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <LanguageSelector 
              isScrolled={scrolled} 
              isHomePage={window.location.pathname === '/'} 
              currentLanguage={currentLanguage}
              languages={languages}
              onLanguageChange={handleLanguageChange}
            />
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            {user ? (
              <div className="relative group">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "flex items-center gap-2",
                    scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
                  )}
                  aria-label="User account"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden md:inline">{t('user.account')}</span>
                </Button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                  <Link to="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    {t('user.profile')}
                  </Link>
                  <Link to="/mis-reservas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    {t('user.bookings')}
                  </Link>
                  {user.user_metadata?.isAdmin && (
                    <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      {t('navigation.dashboard')}
                    </Link>
                  )}
                  <button onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    {t('user.logout')}
                  </button>
                </div>
              </div>
            ) : (
              <Button 
                className="bg-red-600 hover:bg-red-700"
                size="sm"
              >
                <Link to="/login" className="text-white">{t('auth.login')}</Link>
              </Button>
            )}
            
            <Button 
              className="bg-red-600 hover:bg-red-700 hidden md:flex"
              size="sm"
            >
              <Link to="/tours" className="text-white">{t('navigation.book_now')}</Link>
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "md:hidden",
                scrolled ? "text-gray-700" : "text-white"
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Barra de búsqueda */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-100 py-3 bg-white"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder={t('tours.search')}
                  className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent" 
                  aria-label={t('navigation.search')}
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Menú móvil */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-lg overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                to="/" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('navigation.home')}
              </Link>
              <Link 
                to="/tours" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('navigation.tours')}
              </Link>
              <Link 
                to="/servicios" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('navigation.services')}
              </Link>
              <Link 
                to="/experiencias" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('navigation.experiences')}
              </Link>
              <Link 
                to="/sobre-nosotros" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('navigation.about')}
              </Link>
              <Link 
                to="/contacto" 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('navigation.contact')}
              </Link>
              
              <div className="pt-4 border-t border-gray-200">
                <Button className="w-full bg-red-600 hover:bg-red-700 mb-2">
                  <Link to="/tours" className="text-white w-full" onClick={() => setIsMenuOpen(false)}>
                    {t('navigation.book_now')}
                  </Link>
                </Button>
                
                {user ? (
                  <>
                    <Link to="/perfil" className="w-full block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full mb-2">
                        {t('user.profile')}
                      </Button>
                    </Link>
                    <Button 
                      variant="outline" 
                      className="w-full text-red-600" 
                      onClick={() => {
                        handleSignOut();
                        setIsMenuOpen(false);
                      }}
                    >
                      {t('user.logout')}
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" className="w-full">
                    <Link to="/login" className="w-full" onClick={() => setIsMenuOpen(false)}>
                      {t('auth.login')}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default TopNav;
