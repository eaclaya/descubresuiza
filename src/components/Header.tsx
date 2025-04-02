
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, MapPin, Clock, Search, Globe } from "lucide-react";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

// Idiomas disponibles
const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' }
];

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

  return (
    <>
      {/* Barra superior de información de contacto */}
      <div className="bg-red-600 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4 text-sm">
              <a href="tel:+41123456789" className="flex items-center hover:text-gray-200 transition-colors" aria-label="Llamar por teléfono">
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>+41 123 456 789</span>
              </a>
              <a href="mailto:info@descubresuiza.com" className="flex items-center hover:text-gray-200 transition-colors" aria-label="Enviar email">
                <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>info@descubresuiza.com</span>
              </a>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>Zürich, Suiza</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>Lun-Vie: 9:00-18:00</span>
              </div>
              <div className="relative group">
                <button
                  className="flex items-center hover:text-gray-200 transition-colors"
                  aria-label={`Cambiar idioma, actual: ${currentLanguage.name}`}
                >
                  <Globe className="w-4 h-4 mr-2" aria-hidden="true" />
                  <span>{currentLanguage.code.toUpperCase()}</span>
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang)}
                      className={`block w-full text-left px-4 py-2 text-sm ${
                        currentLanguage.code === lang.code
                          ? "bg-red-50 text-red-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Header principal con navegación */}
      <header 
        className={`fixed top-0 md:top-9 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-white bg-opacity-90 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link to="/" className="text-xl font-bold text-red-600 flex items-center">
                <svg 
                  width="30" 
                  height="24" 
                  viewBox="0 0 542 208" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="mr-2"
                >
                  <path d="M175.5 11L348 196.5H1L175.5 11Z" stroke="#B91C1C" strokeWidth="20"/>
                  <path d="M366.5 28L539 213.5H192L366.5 28Z" stroke="#B91C1C" strokeWidth="20"/>
                </svg>
                Descubre Suiza
              </Link>
            </div>
            
            {/* Navegación desktop */}
            <div className="hidden md:flex items-center">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link to="/" className={`text-sm px-3 py-2 font-medium ${isActive('/') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}>
                      Inicio
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link to="/experiencias" className={`text-sm px-3 py-2 font-medium ${isActive('/experiencias') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}>
                      Experiencias
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link to="/tours" className={`text-sm px-3 py-2 font-medium ${isActive('/tours') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}>
                      Tours
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link to="/servicios" className={`text-sm px-3 py-2 font-medium ${isActive('/servicios') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}>
                      Servicios
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className={`text-sm font-medium ${isActive('/blog') || isActive('/sobre-nosotros') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}>
                      Más
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[200px] gap-3 p-4">
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              to="/blog"
                              className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors ${
                                isActive('/blog') 
                                  ? 'bg-red-50 text-red-600' 
                                  : 'hover:bg-gray-100 hover:text-red-600 focus:bg-gray-100'
                              }`}
                            >
                              <div className="text-sm font-medium">Blog</div>
                              <p className="line-clamp-2 text-xs leading-snug text-gray-500">
                                Artículos y consejos sobre Suiza
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              to="/sobre-nosotros"
                              className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors ${
                                isActive('/sobre-nosotros') 
                                  ? 'bg-red-50 text-red-600' 
                                  : 'hover:bg-gray-100 hover:text-red-600 focus:bg-gray-100'
                              }`}
                            >
                              <div className="text-sm font-medium">Sobre Nosotros</div>
                              <p className="line-clamp-2 text-xs leading-snug text-gray-500">
                                Conoce nuestro equipo y misión
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              to="/contacto"
                              className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors ${
                                isActive('/contacto') 
                                  ? 'bg-red-50 text-red-600' 
                                  : 'hover:bg-gray-100 hover:text-red-600 focus:bg-gray-100'
                              }`}
                            >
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
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-gray-500 hover:text-red-600 transition-colors" aria-label="Buscar">
                <Search className="h-5 w-5" />
              </button>
              <Button className="bg-red-600 text-white hover:bg-red-700">
                <Link to="/tours" className="w-full">Reservar ahora</Link>
              </Button>
            </div>
            
            {/* Menú móvil */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-gray-500 hover:text-red-600 mr-4 transition-colors" aria-label="Buscar">
                <Search className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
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
        {searchOpen && (
          <div className="border-t border-gray-100 py-3 bg-white">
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
          </div>
        )}
        
        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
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
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang)}
                      className={`px-3 py-2 text-sm font-medium rounded-md text-center ${
                        currentLanguage.code === lang.code
                          ? "bg-red-50 text-red-600"
                          : "text-gray-700 hover:bg-gray-50 hover:text-red-600"
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="pt-4 pb-2 border-t border-gray-200">
                <div className="flex items-center px-3">
                  <Phone className="w-4 h-4 text-gray-500 mr-2" aria-hidden="true" />
                  <a href="tel:+41123456789" className="text-sm text-gray-600">+41 123 456 789</a>
                </div>
                <div className="flex items-center px-3 mt-2">
                  <Mail className="w-4 h-4 text-gray-500 mr-2" aria-hidden="true" />
                  <a href="mailto:info@descubresuiza.com" className="text-sm text-gray-600">info@descubresuiza.com</a>
                </div>
              </div>
              <div className="pt-2">
                <Button className="w-full bg-red-600 text-white hover:bg-red-700" onClick={() => setIsMenuOpen(false)}>
                  <Link to="/tours" className="w-full">Reservar ahora</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Espacio para que el contenido no quede debajo del header */}
      <div className="h-16 md:h-[6.25rem]"></div>
    </>
  );
};

export default Header;
