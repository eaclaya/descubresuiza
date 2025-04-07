
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SubmenuItem {
  path: string;
  text: string;
}

interface NavItem {
  path: string;
  text: string;
  submenu?: SubmenuItem[];
}

interface DesktopNavProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const DesktopNav = ({ isScrolled, isHomePage }: DesktopNavProps) => {
  const location = useLocation();
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  
  // Verificar si un path está activo
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Manejar hover para abrir/cerrar submenús
  const handleMouseEnter = (path: string) => {
    setActiveSubmenu(path);
  };

  const handleMouseLeave = () => {
    setActiveSubmenu(null);
  };

  // Definir los elementos del menú con sus submenús
  const navLinks: NavItem[] = [
    { path: "/", text: "Inicio" },
    { 
      path: "/experiencias", 
      text: "Experiencias",
      submenu: [
        { path: "/experiencias/lagos", text: "Lagos Cristalinos" },
        { path: "/experiencias/trenes", text: "Trenes Panorámicos" },
        { path: "/experiencias/paisajes", text: "Paisajes Alpinos" },
        { path: "/experiencias/gastronomia", text: "Gastronomía Local" }
      ]
    },
    { 
      path: "/tours", 
      text: "Tours",
      submenu: [
        { path: "/tours/zurich", text: "Zurich" },
        { path: "/tours/alpes", text: "Alpes Suizos" },
        { path: "/tours/privados", text: "Tours Privados" },
        { path: "/tours/grupos", text: "Tours en Grupo" }
      ]
    },
    { 
      path: "/servicios", 
      text: "Servicios",
      submenu: [
        { path: "/servicios/traslados", text: "Traslados" },
        { path: "/servicios/guias", text: "Guías Turísticos" },
        { path: "/servicios/fotografias", text: "Sesiones Fotográficas" },
        { path: "/servicios/consultoria", text: "Consultoría de Viaje" }
      ] 
    },
    { path: "/blog", text: "Blog" },
    { path: "/sobre-nosotros", text: "Sobre Nosotros" },
    { path: "/contacto", text: "Contacto" }
  ];

  // Animaciones para el submenú
  const subMenuAnimate = {
    enter: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.2, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: -5,
      transition: { duration: 0.15, ease: "easeIn" }
    }
  };

  return (
    <div className="hidden md:flex items-center">
      <nav className="flex items-center space-x-1" aria-label="Menú principal">
        {navLinks.map(link => (
          <div 
            key={link.path}
            className="relative"
            onMouseEnter={() => handleMouseEnter(link.path)}
            onMouseLeave={handleMouseLeave}
          >
            <Link 
              to={link.path} 
              className={cn(
                "text-sm px-3 py-2 font-medium transition-colors inline-flex items-center",
                link.submenu ? "group" : "",
                isActive(link.path) 
                  ? 'text-red-600' 
                  : isScrolled || !isHomePage
                    ? 'text-gray-700 hover:text-red-600'
                    : 'text-black hover:text-white/80'
              )}
              aria-current={isActive(link.path) ? "page" : undefined}
              aria-expanded={link.submenu && activeSubmenu === link.path ? "true" : "false"}
            >
              {link.text}
              {link.submenu && (
                <ChevronDown 
                  className={cn(
                    "ml-1 h-4 w-4 transition-transform duration-200",
                    activeSubmenu === link.path ? "rotate-180" : ""
                  )}
                />
              )}
            </Link>
            
            {/* Submenú desplegable */}
            {link.submenu && (
              <AnimatePresence>
                {activeSubmenu === link.path && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate="enter"
                    exit="exit"
                    variants={subMenuAnimate}
                    className={cn(
                      "absolute left-0 mt-1 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50",
                      isScrolled || !isHomePage ? "text-gray-700" : "border border-white/10"
                    )}
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby={`${link.text}-menu-button`}
                  >
                    <div className="py-1">
                      {link.submenu.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors"
                          role="menuitem"
                        >
                          {subItem.text}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default DesktopNav;
