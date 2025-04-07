
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, setIsOpen }) => {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      window.location.href = '/';
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
              onClick={() => setIsOpen(false)}
            >
              Inicio
            </Link>
            <Link 
              to="/experiencias" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Experiencias
            </Link>
            <Link 
              to="/tours" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Tours
            </Link>
            <Link 
              to="/servicios" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Servicios
            </Link>
            <Link 
              to="/blog" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Blog
            </Link>
            <Link 
              to="/sobre-nosotros" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Sobre Nosotros
            </Link>
            <Link 
              to="/contacto" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Contacto
            </Link>
            
            <div className="pt-4 border-t border-gray-200">
              <Button className="w-full bg-red-600 hover:bg-red-700 mb-2">
                <Link to="/tours" className="text-white w-full" onClick={() => setIsOpen(false)}>
                  Reservar ahora
                </Link>
              </Button>
              
              {user ? (
                <>
                  <Link to="/perfil" className="w-full block" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full mb-2">
                      Mi Perfil
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    className="w-full text-red-600" 
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                  >
                    Cerrar Sesión
                  </Button>
                </>
              ) : (
                <Button variant="outline" className="w-full">
                  <Link to="/login" className="w-full" onClick={() => setIsOpen(false)}>
                    Iniciar Sesión
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
