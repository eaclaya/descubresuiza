
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface DesktopNavProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const DesktopNav = ({ isScrolled, isHomePage }: DesktopNavProps) => {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="hidden md:flex items-center">
      <nav className="flex items-center space-x-6">
        <Link 
          to="/" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Inicio
        </Link>
        <Link 
          to="/experiencias" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/experiencias') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Experiencias
        </Link>
        <Link 
          to="/tours" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/tours') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Tours
        </Link>
        <Link 
          to="/servicios" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/servicios') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Servicios
        </Link>
        <Link 
          to="/blog" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/blog') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Blog
        </Link>
        <Link 
          to="/sobre-nosotros" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/sobre-nosotros') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Sobre Nosotros
        </Link>
        <Link 
          to="/contacto" 
          className={cn(
            "text-sm px-3 py-2 font-medium transition-colors",
            isActive('/contacto') 
              ? 'text-red-600' 
              : isScrolled || !isHomePage
                ? 'text-gray-700 hover:text-red-600'
                : 'text-black hover:text-white/80'
          )}
        >
          Contacto
        </Link>
      </nav>
    </div>
  );
};

export default DesktopNav;
