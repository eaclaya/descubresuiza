
import { useNavigate } from "react-router-dom";
import { User, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useLanguage } from "@/context/LanguageContext";

interface UserMenuProps {
  user: any | null;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled: boolean;
  isHomePage: boolean;
  cartItemCount?: number;
}

const UserMenu = ({ user, onSignOut, onLoginClick, isScrolled, isHomePage, cartItemCount = 0 }: UserMenuProps) => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { toast } = useToast();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { getLocalizedPath } = useLanguage();
  
  // Limpiar timeout al desmontar el componente
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  const handleOpenMenu = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const handleCloseMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 350); // Aumentado a 350ms para dar más tiempo
  };

  const handleMenuMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleCartClick = () => {
    navigate(getLocalizedPath('/carrito'));
  };

  const handleDashboardClick = () => {
    navigate(getLocalizedPath('/dashboard'));
    setDropdownOpen(false);
  };

  const handleReservationsClick = () => {
    navigate(getLocalizedPath('/mis-reservas'));
    setDropdownOpen(false);
  };

  const handleSignOut = () => {
    onSignOut();
    setDropdownOpen(false);
    // Removido el toast aquí para evitar mensajes duplicados
  };
  
  // Determinar el color correcto para los iconos
  const iconColors = isHomePage && !isScrolled 
    ? "text-black" // En la página de inicio sin scroll
    : "text-gray-700"; // En otras páginas o con scroll
  
  return (
    <div className="flex items-center space-x-2">
      {/* Carrito de compras */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost"
              size="icon" 
              className={cn(
                "flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors relative p-2",
                iconColors,
                "hover:text-red-600"
              )}
              onClick={handleCartClick}
              aria-label="Carrito de compras"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Carrito</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* Menú de usuario */}
      {user ? (
        <div 
          ref={menuRef}
          className="relative" 
          onMouseEnter={handleOpenMenu}
          onMouseLeave={handleCloseMenu}
        >
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost"
                  size="icon" 
                  className={cn(
                    "flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors p-2",
                    iconColors,
                    "hover:text-red-600"
                  )}
                  aria-label="Mi cuenta"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                >
                  <User className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Mi cuenta</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          {/* Menú desplegable */}
          {dropdownOpen && (
            <div 
              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-[100]"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="user-menu-button"
              onMouseEnter={handleMenuMouseEnter}
              onMouseLeave={handleCloseMenu}
            >
              <div 
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 cursor-pointer"
                onClick={handleDashboardClick}
                role="menuitem"
              >
                Dashboard
              </div>
              <div
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 cursor-pointer"
                onClick={handleReservationsClick}
                role="menuitem"
              >
                Mis Reservas
              </div>
              <div 
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 cursor-pointer"
                onClick={handleSignOut}
                role="menuitem"
              >
                Cerrar Sesión
              </div>
            </div>
          )}
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="icon"
          className={cn(
            "rounded-full p-2",
            iconColors,
            "hover:bg-gray-100 hover:text-red-600"
          )}
          onClick={onLoginClick}
          aria-label="Iniciar sesión"
        >
          <User className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
};

export default UserMenu;
