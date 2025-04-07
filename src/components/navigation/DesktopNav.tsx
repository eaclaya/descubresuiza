
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";

interface DesktopNavProps {
  isScrolled: boolean;
  isHomePage: boolean;
}

const DesktopNav = ({ isScrolled, isHomePage }: DesktopNavProps) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});
  
  // Estructura del menú principal con submenús
  const menuItems = [
    {
      title: "Experiencias",
      path: "/experiencias",
      submenu: [
        { title: "Lagos", path: "/experiencias/lagos" },
        { title: "Trenes Panorámicos", path: "/experiencias/trenes" },
        { title: "Paisajes Alpinos", path: "/experiencias/paisajes" },
        { title: "Gastronomía", path: "/experiencias/gastronomia" }
      ]
    },
    {
      title: "Tours",
      path: "/tours",
      submenu: [
        { title: "Tours en Zurich", path: "/zurich" }, 
        { title: "Tours Alpinos", path: "/tours/alpes" },
        { title: "Tours Privados", path: "/tours/privados" },
        { title: "Tours en Grupo", path: "/tours/grupos" }
      ]
    },
    {
      title: "Servicios",
      path: "/servicios",
      submenu: [
        { title: "Traslados", path: "/servicios/traslados" },
        { title: "Guías Especializados", path: "/servicios/guias" },
        { title: "Fotografía", path: "/servicios/fotografias" },
        { title: "Consultoría de Viajes", path: "/servicios/consultoria" }
      ] 
    },
    {
      title: "Sobre Nosotros",
      path: "/sobre-nosotros",
      submenu: [
        { title: "Conoce a nuestro equipo", path: "/nuestro-equipo" },
        { title: "Nuestra Flota", path: "/flota" }
      ]
    },
    {
      title: "Blog",
      path: "/blog",
      submenu: []
    },
    {
      title: "Contacto",
      path: "/contacto",
      submenu: []
    },
  ];

  // Limpiar timeout al desmontar el componente
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  const handleMouseEnter = (title: string) => {
    // Limpiar cualquier timeout existente
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(title);
  };
  
  const handleMouseLeave = () => {
    // Añadir delay antes de cerrar el dropdown
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 350); // Aumentado a 350ms de delay para dar más tiempo
  };

  const handleItemClick = () => {
    setActiveDropdown(null);
  };

  // Añadir manejador de eventos para mantener el dropdown abierto
  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };
  
  return (
    <nav className="hidden md:block ml-6">
      <ul className="flex space-x-6">
        {menuItems.map((item) => (
          <li 
            key={item.title} 
            className="relative group"
            ref={(el) => dropdownRefs.current[item.title] = el}
            onMouseEnter={() => handleMouseEnter(item.title)}
            onMouseLeave={handleMouseLeave}
          >
            <Link 
              to={item.path} 
              className={cn(
                "inline-flex items-center py-3 px-2 text-base font-medium transition-colors hover:text-red-600", // Añadido padding horizontal
                isScrolled || !isHomePage
                  ? "text-gray-700" 
                  : "text-white hover:text-white/90"
              )}
              onClick={handleItemClick}
            >
              {item.title}
              {item.submenu.length > 0 && (
                <ChevronDown className="ml-1 h-4 w-4" />
              )}
            </Link>
            
            {/* Submenú */}
            {item.submenu.length > 0 && activeDropdown === item.title && (
              <div 
                className="absolute left-0 mt-1 w-64 origin-top-left bg-white border border-gray-100 rounded-md shadow-lg z-50 py-2"
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {item.submenu.map((subItem) => (
                  <Link
                    key={subItem.title}
                    to={subItem.path}
                    className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600"
                    onClick={handleItemClick}
                  >
                    {subItem.title}
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DesktopNav;
