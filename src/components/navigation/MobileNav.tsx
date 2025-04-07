
import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { User, ShoppingCart, ChevronDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick: () => void;
  onDashboardClick: () => void;
  onSignOutClick: () => void;
  user: any | null;
  currentLanguage: { code: string; name: string };
  languages: { code: string; name: string }[];
  onLanguageChange: (lang: { code: string; name: string }) => void;
  cartItemCount?: number;
}

const MobileNav = ({
  isOpen,
  onClose,
  onLoginClick,
  onDashboardClick,
  onSignOutClick,
  user,
  currentLanguage,
  languages,
  onLanguageChange,
  cartItemCount = 0
}: MobileNavProps) => {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  
  // Toggle submenú
  const toggleSubmenu = (path: string) => {
    setOpenSubmenu(openSubmenu === path ? null : path);
  };

  // Definir los elementos del menú con sus submenús
  const navLinks = [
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
        { path: "/zurich", text: "Zurich" },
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
    { 
      path: "/sobre-nosotros", 
      text: "Sobre Nosotros",
      submenu: [
        { path: "/nuestro-equipo", text: "Conoce a nuestro equipo" }
      ]
    },
    { path: "/contacto", text: "Contacto" }
  ];

  return (
    <motion.div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div 
        className="fixed inset-y-0 right-0 max-w-full w-[85%] bg-white shadow-xl overflow-y-auto"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.3 }}
      >
        <div className="p-6"> {/* Aumentado el padding */}
          <div className="flex items-center justify-between mb-8">
            <h5 className="text-xl font-semibold">Menú</h5>
            <button 
              onClick={onClose} 
              className="p-3 rounded-full hover:bg-gray-100 text-gray-700" 
              aria-label="Cerrar menú"
            >
              <span className="sr-only">Cerrar menú</span>
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <nav className="space-y-3"> {/* Aumentado el espacio entre elementos */}
            {navLinks.map((link) => (
              <Fragment key={link.path}>
                {link.submenu ? (
                  <div className="border-b border-gray-100 py-3"> {/* Aumentado el padding vertical */}
                    <button 
                      className="flex items-center justify-between w-full py-4 px-5 text-left text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-150"
                      onClick={() => toggleSubmenu(link.path)}
                      aria-expanded={openSubmenu === link.path}
                    >
                      <span className="text-lg font-medium">{link.text}</span>
                      <ChevronDown 
                        className={cn(
                          "h-5 w-5 transition-transform duration-200",
                          openSubmenu === link.path ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    
                    {openSubmenu === link.path && (
                      <motion.div 
                        className="mt-2 ml-5 space-y-3" {/* Aumentado el espacio y margen */}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {link.submenu.map(subItem => (
                          <Link 
                            key={subItem.path}
                            to={subItem.path} 
                            className="block py-4 px-5 text-base text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-150"
                            onClick={onClose}
                          >
                            {subItem.text}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <Link 
                    to={link.path} 
                    className="block py-4 px-5 text-lg font-medium text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-150 border-b border-gray-100"
                    onClick={onClose}
                  >
                    {link.text}
                  </Link>
                )}
              </Fragment>
            ))}
          </nav>
          
          <div className="mt-10 pt-6 border-t border-gray-200"> {/* Aumentado el margin-top */}
            {/* Selector de idioma para móvil */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Globe className="h-5 w-5 text-gray-500 mr-3" />
                <span className="text-lg font-medium">Idioma</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={cn(
                      "py-3 px-4 text-base rounded-lg transition-colors",
                      currentLanguage.code === lang.code 
                        ? "bg-red-600 text-white" 
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                    onClick={() => onLanguageChange(lang)}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Botones de usuario y carrito para móvil */}
            <div className="flex flex-col space-y-5"> {/* Aumentado el espacio entre elementos */}
              <Link 
                to="/carrito" 
                className="flex items-center justify-between p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                onClick={onClose}
              >
                <div className="flex items-center">
                  <ShoppingCart className="h-6 w-6 text-gray-700 mr-4" />
                  <span className="text-lg font-medium">Mi Carrito</span>
                </div>
                {cartItemCount > 0 && (
                  <span className="bg-red-600 text-white rounded-full text-sm w-7 h-7 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </Link>
              
              {user ? (
                <>
                  <a 
                    href="#"
                    className="flex items-center justify-start p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      onDashboardClick();
                      onClose();
                    }}
                  >
                    <User className="h-6 w-6 mr-4 text-gray-700" />
                    <span className="text-lg font-medium">Mi Cuenta</span>
                  </a>
                  <a 
                    href="#"
                    className="flex items-center justify-center p-5 bg-red-50 rounded-xl hover:bg-red-100 transition-colors cursor-pointer text-red-600 text-lg font-medium"
                    onClick={(e) => {
                      e.preventDefault();
                      onSignOutClick();
                      onClose();
                    }}
                  >
                    Cerrar Sesión
                  </a>
                </>
              ) : (
                <Button 
                  onClick={() => {
                    onLoginClick();
                    onClose();
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white p-5 h-auto text-lg font-medium rounded-xl"
                >
                  <User className="h-6 w-6 mr-3" />
                  Iniciar Sesión
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MobileNav;
