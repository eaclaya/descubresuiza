
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { MainNav } from "./MainNav";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import LanguageSelector from "./navigation/LanguageSelector";

interface TopNavProps {
  currentLanguage: { code: string; name: string };
  languages: Array<{ code: string; name: string }>;
  onLanguageChange: (lang: { code: string; name: string }) => void;
}

const TopNav = ({ currentLanguage, languages, onLanguageChange }: TopNavProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Detectar si estamos en la página de inicio
  const isHomePage = location.pathname === '/' || location.pathname === '/en';
  
  // Detectar si estamos en la versión en inglés
  const isEnglish = location.pathname.startsWith('/en');
  
  // Prefijo para las rutas según el idioma
  const prefix = isEnglish ? '/en' : '';
  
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
              <MainNav 
                className={scrolled ? "text-gray-700" : "text-white"} 
                isEnglish={isEnglish} 
                prefix={prefix}
              />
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
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <LanguageSelector 
              currentLanguage={currentLanguage} 
              languages={languages} 
              onLanguageChange={onLanguageChange} 
              isScrolled={scrolled}
              isHomePage={isHomePage}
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
                  <span className="hidden md:inline">{isEnglish ? "My Account" : "Mi Cuenta"}</span>
                </Button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                  <Link to={`${prefix}/perfil`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    {isEnglish ? "My Profile" : "Mi Perfil"}
                  </Link>
                  <Link to={`${prefix}/mis-reservas`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    {isEnglish ? "My Reservations" : "Mis Reservas"}
                  </Link>
                  {user.user_metadata?.isAdmin && (
                    <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Dashboard
                    </Link>
                  )}
                  <button onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    {isEnglish ? "Logout" : "Cerrar Sesión"}
                  </button>
                </div>
              </div>
            ) : (
              <Button 
                className="bg-red-600 hover:bg-red-700"
                size="sm"
              >
                <Link to="/login" className="text-white">{isEnglish ? "Login" : "Iniciar Sesión"}</Link>
              </Button>
            )}
            
            <Button 
              className="bg-red-600 hover:bg-red-700 hidden md:flex"
              size="sm"
            >
              <Link to={`${prefix}/tours`} className="text-white">{isEnglish ? "Book Now" : "Reservar"}</Link>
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
                  placeholder={isEnglish ? "Search destinations, tours, activities..." : "Buscar destinos, tours, actividades..."} 
                  className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent" 
                  aria-label={isEnglish ? "Search the site" : "Buscar en el sitio"} 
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
                to={`${prefix}/`} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {isEnglish ? "Home" : "Inicio"}
              </Link>
              <Link 
                to={`${prefix}/tours`} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Tours
              </Link>
              <Link 
                to={`${prefix}/servicios`} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {isEnglish ? "Services" : "Servicios"}
              </Link>
              <Link 
                to={`${prefix}/experiencias`} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {isEnglish ? "Experiences in Switzerland" : "Experiencias en Suiza"}
              </Link>
              <Link 
                to={`${prefix}/sobre-nosotros`} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {isEnglish ? "About Us" : "Sobre Nosotros"}
              </Link>
              <Link 
                to={`${prefix}/contacto`} 
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {isEnglish ? "Contact" : "Contacto"}
              </Link>
              
              <div className="pt-4 border-t border-gray-200">
                <Button className="w-full bg-red-600 hover:bg-red-700 mb-2">
                  <Link to={`${prefix}/tours`} className="text-white w-full" onClick={() => setIsMenuOpen(false)}>
                    {isEnglish ? "Book Now" : "Reservar ahora"}
                  </Link>
                </Button>
                
                {user ? (
                  <>
                    <Link to={`${prefix}/perfil`} className="w-full block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full mb-2">
                        {isEnglish ? "My Profile" : "Mi Perfil"}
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
                      {isEnglish ? "Logout" : "Cerrar Sesión"}
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" className="w-full">
                    <Link to="/login" className="w-full" onClick={() => setIsMenuOpen(false)}>
                      {isEnglish ? "Login" : "Iniciar Sesión"}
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
