
import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { User, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface UserMenuProps {
  user: any | null;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled?: boolean;
  isHomePage?: boolean;
  cartItemCount?: number;
}

const UserMenu = ({ 
  user, 
  onSignOut, 
  onLoginClick, 
  isScrolled, 
  isHomePage,
  cartItemCount = 0
}: UserMenuProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const iconColorClass = isHomePage && !isScrolled ? "text-black" : "text-black";

  return (
    <div className="flex items-center space-x-4">
      <Link
        to="/carrito"
        className="relative p-2 rounded-full hover:bg-gray-100/20 transition-colors"
        aria-label="Carrito de compras"
      >
        <ShoppingCart className={cn("h-5 w-5", iconColorClass)} />
        {cartItemCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            {cartItemCount}
          </span>
        )}
      </Link>
      
      <div className="relative">
        {user ? (
          <button
            className={cn(
              "flex items-center gap-2 p-2 rounded-full transition-colors hover:bg-gray-100/20",
              iconColorClass, "hover:text-red-600"
            )}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Menú de usuario"
          >
            <User className={cn("h-5 w-5", iconColorClass)} />
            <span className={cn("hidden md:block text-sm font-medium", iconColorClass)}>
              {user.user_metadata?.full_name || "Mi Cuenta"}
            </span>
          </button>
        ) : (
          <button
            className={cn(
              "flex items-center gap-2 p-2 rounded-full transition-colors hover:bg-gray-100/20",
              iconColorClass, "hover:text-red-600"
            )}
            onClick={onLoginClick}
            aria-label="Iniciar sesión"
          >
            <User className={cn("h-5 w-5", iconColorClass)} />
            <span className={cn("hidden md:block text-sm font-medium", iconColorClass)}>
              Iniciar Sesión
            </span>
          </button>
        )}
        
        {user && (
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                onMouseLeave={() => setIsMenuOpen(false)}
              >
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">
                    {user.user_metadata?.full_name || user.email}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                
                <Link
                  to="/dashboard"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                
                <Link
                  to="/mis-reservas"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mis Reservas
                </Link>
                
                {user.user_metadata?.isAdmin && (
                  <Link
                    to="/admin/configuracion"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Administración
                  </Link>
                )}
                
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  onClick={() => {
                    onSignOut();
                    setIsMenuOpen(false);
                  }}
                >
                  Cerrar Sesión
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default UserMenu;
