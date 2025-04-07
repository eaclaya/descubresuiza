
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

  const navLinks = [
    { path: "/", text: "Inicio" },
    { path: "/experiencias", text: "Experiencias" },
    { path: "/tours", text: "Tours" },
    { path: "/servicios", text: "Servicios" },
    { path: "/blog", text: "Blog" },
    { path: "/sobre-nosotros", text: "Sobre Nosotros" },
    { path: "/contacto", text: "Contacto" }
  ];

  return (
    <div className="hidden md:flex items-center">
      <nav className="flex items-center space-x-6" aria-label="Menú principal">
        {navLinks.map(link => (
          <Link 
            key={link.path}
            to={link.path} 
            className={cn(
              "text-sm px-3 py-2 font-medium transition-colors",
              isActive(link.path) 
                ? 'text-red-600' 
                : isScrolled || !isHomePage
                  ? 'text-gray-700 hover:text-red-600'
                  : 'text-black hover:text-white/80'
            )}
            aria-current={isActive(link.path) ? "page" : undefined}
          >
            {link.text}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default DesktopNav;
