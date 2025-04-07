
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
    }, 300); // 300ms de delay
  };

  const handleMenuMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleCartClick = () => {
    navigate('/carrito');
  };

  const handleDashboardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/dashboard');
    setDropdownOpen(false);
  };

  const handleReservationsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/mis-reservas');
    setDropdownOpen(false);
  };

  const handleSignOut = (e: React.MouseEvent) => {
    e.preventDefault();
    onSignOut();
    setDropdownOpen(false);
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión correctamente",
      duration: 3000,
    });
  };
  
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
                "flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors relative",
                isScrolled || !isHomePage
                  ? "text-gray-700 hover:text-red-600" 
                  : "text-black hover:text-red-600"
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
                    "flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors",
                    isScrolled || !isHomePage
                      ? "text-gray-700 hover:text-red-600" 
                      : "text-black hover:text-red-600"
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
              <a 
                href="#"
                onClick={handleDashboardClick} 
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 cursor-pointer"
                role="menuitem"
              >
                Dashboard
              </a>
              <a 
                href="#"
                onClick={handleReservationsClick} 
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 cursor-pointer"
                role="menuitem"
              >
                Mis Reservas
              </a>
              <a 
                href="#"
                onClick={handleSignOut} 
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 cursor-pointer"
                role="menuitem"
              >
                Cerrar Sesión
              </a>
            </div>
          )}
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="icon"
          className="rounded-full text-gray-700 hover:text-red-600"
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
