
import { Link } from "react-router-dom";
import { User, ChevronDown, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type UserMenuProps = {
  user: any | null;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled?: boolean;
  isHomePage?: boolean;
  cartItemCount: number;
  minimal?: boolean;
};

export default function UserMenu({
  user,
  onSignOut,
  onLoginClick,
  isScrolled = false,
  isHomePage = false,
  cartItemCount = 0,
  minimal = false
}: UserMenuProps) {
  const textColorClass = isHomePage && !isScrolled ? "text-black" : "text-black";
  
  if (minimal) {
    return (
      <div className="flex items-center space-x-1">
        {cartItemCount > 0 && (
          <Link 
            to="/carrito" 
            className="relative p-0.5 rounded-full transition-colors hover:bg-gray-100"
            aria-label="Carrito de compras"
          >
            <ShoppingCart className={cn("h-4 w-4 sm:h-5 sm:w-5", textColorClass)} />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-3 w-3 sm:h-4 sm:w-4 flex items-center justify-center" style={{ fontSize: '0.65rem' }}>
              {cartItemCount}
            </span>
          </Link>
        )}
        
        {user ? (
          <Button 
            variant="ghost" 
            size="icon"
            className={cn("p-0.5 rounded-full transition-colors hover:bg-gray-100", textColorClass)} 
            onClick={onSignOut}
            aria-label="Usuario"
          >
            <User className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        ) : (
          <Button 
            variant="ghost" 
            size="icon"
            className={cn("p-0.5 rounded-full transition-colors hover:bg-gray-100", textColorClass)} 
            onClick={onLoginClick}
            aria-label="Iniciar sesión"
          >
            <User className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <>
      {cartItemCount > 0 && (
        <Link 
          to="/carrito" 
          className="relative p-0.5 rounded-full transition-colors hover:bg-gray-100"
          aria-label="Carrito de compras"
        >
          <ShoppingCart className={cn("h-5 w-5", textColorClass)} />
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
            {cartItemCount}
          </span>
        </Link>
      )}
      
      {user ? (
        <div className="relative group">
          <button 
            className={cn(
              "flex items-center gap-1 rounded-md px-2 py-1.5 transition-colors",
              "hover:bg-gray-100"
            )}
            aria-expanded="false" 
            aria-haspopup="menu"
          >
            <User className={cn("h-5 w-5", textColorClass)} />
            <span className={cn("hidden 2xl:inline text-sm font-medium", textColorClass)}>Mi Cuenta</span>
            <ChevronDown className={cn("h-4 w-4", textColorClass)} />
          </button>
          
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
            <Link to="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              Mi Perfil
            </Link>
            <Link to="/mis-reservas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              Mis Reservas
            </Link>
            {user.user_metadata?.isAdmin && (
              <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Dashboard
              </Link>
            )}
            <button onClick={onSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              Cerrar Sesión
            </button>
          </div>
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="sm"
          className={cn("flex items-center gap-1 rounded-md px-2 py-1.5 transition-colors", textColorClass)} 
          onClick={onLoginClick}
        >
          <User className="h-5 w-5" />
          <span className="hidden 2xl:inline">Iniciar Sesión</span>
        </Button>
      )}
    </>
  );
}
