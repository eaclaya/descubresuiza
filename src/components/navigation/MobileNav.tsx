
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick: () => void;
  onDashboardClick: () => void;
  onSignOutClick: () => void;
  user: any | null;
  currentLanguage: { code: string; name: string };
  languages: Array<{ code: string; name: string }>;
  onLanguageChange: (lang: { code: string; name: string }) => void;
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
  onLanguageChange
}: MobileNavProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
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
          onClick={onClose}
        >
          Inicio
        </Link>
        <Link 
          to="/experiencias" 
          className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/experiencias') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
          onClick={onClose}
        >
          Experiencias
        </Link>
        <Link 
          to="/tours" 
          className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/tours') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
          onClick={onClose}
        >
          Tours
        </Link>
        <Link 
          to="/servicios" 
          className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/servicios') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
          onClick={onClose}
        >
          Servicios
        </Link>
        <Link 
          to="/blog" 
          className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/blog') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
          onClick={onClose}
        >
          Blog
        </Link>
        <Link 
          to="/sobre-nosotros" 
          className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/sobre-nosotros') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
          onClick={onClose}
        >
          Sobre Nosotros
        </Link>
        <Link 
          to="/contacto" 
          className={`block px-3 py-2 text-base font-medium rounded-md ${isActive('/contacto') ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'}`}
          onClick={onClose}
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
                onClick={() => onLanguageChange(lang)} 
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
              <Button 
                variant="outline" 
                className="w-full mb-2" 
                onClick={() => {
                  onDashboardClick();
                  onClose();
                }}
              >
                Dashboard
              </Button>
              <Button 
                variant="outline" 
                className="w-full mb-2" 
                onClick={() => {
                  handleNavigation('/mis-reservas');
                }}
              >
                Mis Reservas
              </Button>
              <Button 
                variant="outline" 
                className="w-full mb-2 border-red-200 text-red-600" 
                onClick={() => {
                  onSignOutClick();
                  onClose();
                }}
              >
                Cerrar Sesión
              </Button>
            </>
          ) : (
            <Button 
              className="w-full bg-red-600 text-white hover:bg-red-700 mb-2" 
              onClick={() => {
                onLoginClick();
                onClose();
              }}
            >
              Iniciar Sesión
            </Button>
          )}
          <Button 
            className="w-full bg-red-600 text-white hover:bg-red-700" 
            onClick={() => {
              handleNavigation('/tours');
            }}
          >
            Reservar ahora
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default MobileNav;
