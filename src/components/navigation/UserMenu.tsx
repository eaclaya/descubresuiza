
import { useState } from "react";
import { Link } from "react-router-dom";
import { User, ChevronDown, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

type UserMenuProps = {
  user: any | null;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled?: boolean;
  isHomePage?: boolean;
  cartItemCount: number;
  minimal?: boolean;
  isTransparent?: boolean;
};

export default function UserMenu({
  user,
  onSignOut,
  onLoginClick,
  isScrolled = false,
  isHomePage = false,
  cartItemCount = 0,
  minimal = false,
  isTransparent = false
}: UserMenuProps) {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const textColorClass = isTransparent ? "text-white" : "text-black";
  const hoverColorClass = isTransparent ? "hover:bg-white/20" : "hover:bg-gray-100";
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  if (minimal) {
    return (
      <div 
        className="flex items-center space-x-2"
        style={{
          backgroundColor: isTransparent ? 'transparent' : undefined,
          background: isTransparent ? 'none' : undefined
        }}
      >
        {cartItemCount > 0 && (
          <Link 
            to="/carrito" 
            className={cn("relative p-0.5 rounded-full transition-colors", hoverColorClass)}
            aria-label="Carrito de compras"
          >
            <ShoppingCart className={cn("h-5 w-5", textColorClass)} />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {cartItemCount}
            </span>
          </Link>
        )}
        
        {user ? (
          <Button 
            variant="ghost" 
            size="icon"
            className={cn("p-0.5 rounded-full transition-colors", textColorClass, hoverColorClass)} 
            onClick={onSignOut}
            aria-label="Usuario"
            style={{
              backgroundColor: isTransparent ? 'transparent' : undefined,
              background: isTransparent ? 'none' : undefined
            }}
          >
            <User className="h-5 w-5" />
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: isTransparent ? 'transparent' : undefined,
      background: isTransparent ? 'none' : undefined
    }}>
      {cartItemCount > 0 && (
        <Link 
          to="/carrito" 
          className={cn("relative p-0.5 rounded-full transition-colors", hoverColorClass)}
          aria-label="Carrito de compras"
        >
          <ShoppingCart className={cn("h-5 w-5", textColorClass)} />
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
            {cartItemCount}
          </span>
        </Link>
      )}
      
      {user ? (
        <div className="relative">
          <button 
            className={cn(
              "flex items-center gap-1 rounded-md px-2 py-1.5 transition-colors",
              hoverColorClass
            )}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen} 
            aria-haspopup="menu"
            style={{
              backgroundColor: isTransparent ? 'transparent' : undefined,
              background: isTransparent ? 'none' : undefined
            }}
          >
            <User className={cn("h-5 w-5", textColorClass)} />
            <span className={cn("hidden 2xl:inline text-sm font-medium", textColorClass)}>{t('navigation.myAccount')}</span>
            <ChevronDown className={cn("h-4 w-4", textColorClass)} />
          </button>
          
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
              <Link 
                to="/perfil" 
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('userMenu.profile')}
              </Link>
              <Link 
                to="/mis-reservas" 
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('userMenu.bookings')}
              </Link>
              {user.user_metadata?.isAdmin && (
                <Link 
                  to="/dashboard" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('userMenu.dashboard')}
                </Link>
              )}
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onSignOut();
                }} 
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {t('userMenu.logout')}
              </button>
            </div>
          )}
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="sm"
          className={cn("flex items-center gap-1 rounded-md px-2 py-1.5 transition-colors", textColorClass)} 
          onClick={onLoginClick}
          style={{
            backgroundColor: isTransparent ? 'transparent' : undefined,
            background: isTransparent ? 'none' : undefined
          }}
        >
          <User className="h-5 w-5" />
          <span className="hidden 2xl:inline">{t('navigation.login')}</span>
        </Button>
      )}
    </div>
  );
}
