
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Search, Globe, User, ChevronDown } from "lucide-react";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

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
  const { user, signOut } = useAuth();
  
  const isHomePage = location.pathname === "/";

  const isActive = (path: string) => {
    return location.pathname === path;
  };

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
      window.location.href = '/';
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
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
              ? "bg-black/20 backdrop-blur-sm" 
              : "bg-white bg-opacity-90 backdrop-blur-sm"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" aria-label="Descubre Suiza - Página principal">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <img 
                    alt="Logo Descubre Suiza" 
                    className="h-12 w-auto" 
                    src="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" 
                  />
                </motion.div>
              </Link>
            </div>
            
            {/* Navegación desktop */}
            <div className="hidden md:flex items-center">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link 
                      to="/" 
                      className={cn(
                        "text-sm px-3 py-2 font-medium transition-colors",
                        isActive('/') 
                          ? 'text-red-600' 
                          : scrolled || !isHomePage
                            ? 'text-gray-700 hover:text-red-600'
                            : 'text-white hover:text-white/80'
                      )}
                    >
                      Inicio
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link 
                      to="/experiencias" 
                      className={cn(
                        "text-sm px-3 py-2 font-medium transition-colors",
                        isActive('/experiencias') 
                          ? 'text-red-600' 
                          : scrolled || !isHomePage
                            ? 'text-gray-700 hover:text-red-600'
                            : 'text-white hover:text-white/80'
                      )}
                    >
                      Experiencias
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link 
                      to="/tours" 
                      className={cn(
                        "text-sm px-3 py-2 font-medium transition-colors",
                        isActive('/tours') 
                          ? 'text-red-600' 
                          : scrolled || !isHomePage
                            ? 'text-gray-700 hover:text-red-600'
                            : 'text-white hover:text-white/80'
                      )}
                    >
                      Tours
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link 
                      to="/servicios" 
                      className={cn(
                        "text-sm px-3 py-2 font-medium transition-colors",
                        isActive('/servicios') 
                          ? 'text-red-600' 
                          : scrolled || !isHomePage
                            ? 'text-gray-700 hover:text-red-600'
                            : 'text-white hover:text-white/80'
                      )}
                    >
                      Servicios
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link 
                      to="/blog" 
                      className={cn(
                        "text-sm px-3 py-2 font-medium transition-colors",
                        isActive('/blog') 
                          ? 'text-red-600' 
                          : scrolled || !isHomePage
                            ? 'text-gray-700 hover:text-red-600'
                            : 'text-white hover:text-white/80'
                      )}
                    >
                      Blog
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger 
                      className={cn(
                        "text-sm font-medium",
                        isActive('/sobre-nosotros') || isActive('/contacto')
                          ? 'text-red-600' 
                          : scrolled || !isHomePage
                            ? 'text-gray-700 hover:text-red-600'
                            : 'text-white hover:text-white/80'
                      )}
                    >
                      Más
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[200px] gap-3 p-4">
                        <li>
                          <NavigationMenuLink asChild>
                            <Link to="/sobre-nosotros" className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors ${isActive('/sobre-nosotros') ? 'bg-red-50 text-red-600' : 'hover:bg-gray-100 hover:text-red-600 focus:bg-gray-100'}`}>
                              <div className="text-sm font-medium">Sobre Nosotros</div>
                              <p className="line-clamp-2 text-xs leading-snug text-gray-500">
                                Conoce nuestro equipo y misión
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink asChild>
                            <Link to="/contacto" className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors ${isActive('/contacto') ? 'bg-red-50 text-red-600' : 'hover:bg-gray-100 hover:text-red-600 focus:bg-gray-100'}`}>
                              <div className="text-sm font-medium">Contacto</div>
                              <p className="line-clamp-2 text-xs leading-snug text-gray-500">
                                Escríbenos o llámanos
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "transition-colors",
                  scrolled || !isHomePage
                    ? "text-gray-500 hover:text-red-600" 
                    : "text-white hover:text-white/80"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className="h-5 w-5" />
              </button>

              <div className="relative group">
                <button 
                  type="button" 
                  className={cn(
                    "flex items-center gap-1 transition-colors",
                    scrolled || !isHomePage
                      ? "text-gray-500 hover:text-red-600" 
                      : "text-white hover:text-white/80"
                  )} 
                  aria-expanded="false" 
                  aria-haspopup="true"
                >
                  <Globe className="h-5 w-5" />
                  <span className="text-sm">{currentLanguage.code.toUpperCase()}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                  {languages.map(lang => (
                    <button 
                      key={lang.code} 
                      onClick={() => changeLanguage(lang)} 
                      className={`block w-full text-left px-4 py-2 text-sm ${currentLanguage.code === lang.code ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-100"}`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              {user ? (
                <div className="relative group">
                  <button 
                    type="button" 
                    className={cn(
                      "flex items-center space-x-2 transition-colors",
                      scrolled || !isHomePage
                        ? "text-gray-700 hover:text-red-600" 
                        : "text-white hover:text-white/80"
                    )} 
                    aria-expanded="false" 
                    aria-haspopup="true"
                  >
                    <User className="h-5 w-5" />
                    <span className="text-sm font-medium">Mi Cuenta</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                    <Link to="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Mi Perfil
                    </Link>
                    <Link to="/mis-reservas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Mis Reservas
                    </Link>
                    {user.user_metadata?.isAdmin && (
                      <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Dashboard
                      </Link>
                    )}
                    <button onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Cerrar Sesión
                    </button>
                  </div>
                </div>
              ) : (
                <Button className="bg-red-600 text-white hover:bg-red-700">
                  <Link to="/login" className="w-full">Iniciar Sesión</Link>
                </Button>
              )}
              
              <Button className="bg-red-600 text-white hover:bg-red-700">
                <Link to="/tours" className="w-full">Reservar ahora</Link>
              </Button>
            </div>
            
            {/* Menú móvil */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={cn(
                  "mr-4 transition-colors",
                  scrolled || !isHomePage
                    ? "text-gray-500 hover:text-red-600" 
                    : "text-white hover:text-white/80"
                )} 
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"} 
                aria-expanded={searchOpen}
              >
                <Search className="h-5 w-5" />
              </button>
              
              <button 
                type="button" 
                className={cn(
                  "inline-flex items-center justify-center p-2 rounded-md transition-colors",
                  scrolled || !isHomePage
                    ? "text-gray-400 hover:text-gray-500 hover:bg-gray-100" 
                    : "text-white hover:text-white/80"
                )} 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                aria-expanded={isMenuOpen} 
                aria-label="Menú principal"
              >
                <span className="sr-only">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
                {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
              </button>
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
                    placeholder="Buscar destinos, tours, actividades..." 
                    className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent" 
                    aria-label="Buscar en el sitio" 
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
              className="md:hidden bg-white shadow-lg"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <Link 
                  to="/" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Inicio
                </Link>
                <Link 
                  to="/experiencias" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/experiencias') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Experiencias
                </Link>
                <Link 
                  to="/tours" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/tours') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Tours
                </Link>
                <Link 
                  to="/servicios" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/servicios') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Servicios
                </Link>
                <Link 
                  to="/blog" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/blog') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Blog
                </Link>
                <Link 
                  to="/sobre-nosotros" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/sobre-nosotros') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sobre Nosotros
                </Link>
                <Link 
                  to="/contacto" 
                  className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/contacto') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contacto
                </Link>
                
                {/* Selector de idioma para móvil */}
                <div className="pt-4 pb-2 border-t border-gray-200">
                  <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Idioma
                  </p>
                  <div className="grid grid-cols-2 gap-2 mt-2 px-3">
                    {languages.map(lang => (
                      <button 
                        key={lang.code} 
                        onClick={() => changeLanguage(lang)} 
                        className={`px-3 py-2 text-sm font-medium rounded-md text-center ${currentLanguage.code === lang.code ? "bg-red-50 text-red-600" : "text-gray-700 hover:bg-gray-50 hover:text-red-600"}`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="pt-2">
                  {user ? (
                    <>
                      <Link to="/perfil" className="w-full">
                        <Button variant="outline" className="w-full mb-2" onClick={() => setIsMenuOpen(false)}>
                          Mi Perfil
                        </Button>
                      </Link>
                      <Button 
                        variant="outline" 
                        className="w-full mb-2 border-red-200 text-red-600" 
                        onClick={() => {
                          handleSignOut();
                          setIsMenuOpen(false);
                        }}
                      >
                        Cerrar Sesión
                      </Button>
                    </>
                  ) : (
                    <Button className="w-full bg-red-600 text-white hover:bg-red-700 mb-2" onClick={() => setIsMenuOpen(false)}>
                      <Link to="/login" className="w-full">Iniciar Sesión</Link>
                    </Button>
                  )}
                  <Button className="w-full bg-red-600 text-white hover:bg-red-700" onClick={() => setIsMenuOpen(false)}>
                    <Link to="/tours" className="w-full">Reservar ahora</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Espacio para que el contenido no quede debajo del header */}
      <div className="h-16"></div>
    </>
  );
};

export default Header;
