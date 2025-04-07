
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
import { useState } from "react";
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
  
  const handleOpenMenu = () => {
    setDropdownOpen(true);
  };

  const handleCloseMenu = () => {
    setDropdownOpen(false);
  };

  const handleCartClick = () => {
    navigate('/carrito');
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
    handleCloseMenu();
  };

  const handleReservationsClick = () => {
    navigate('/mis-reservas');
    handleCloseMenu();
  };

  const handleSignOut = () => {
    onSignOut();
    handleCloseMenu();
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
                  : "text-black hover:text-white/80"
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
          className="relative" 
          onMouseEnter={handleOpenMenu}
          onMouseLeave={handleCloseMenu}
          onFocus={handleOpenMenu}
          onBlur={handleCloseMenu}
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
                      : "text-black hover:text-white/80"
                  )}
                  onClick={handleDashboardClick}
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
          <div 
            className={cn(
              "absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 transition-all duration-200",
              dropdownOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[-10px] pointer-events-none"
            )}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="user-menu-button"
          >
            <button 
              onClick={handleDashboardClick} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600"
              role="menuitem"
            >
              Dashboard
            </button>
            <button 
              onClick={handleReservationsClick} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600"
              role="menuitem"
            >
              Mis Reservas
            </button>
            <button 
              onClick={handleSignOut} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600"
              role="menuitem"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="icon"
          className="rounded-full"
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
