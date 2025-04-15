
import { Link } from "react-router-dom";
import { User, ShoppingCart, ChevronDown, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LangContext";

interface UserMenuProps {
  user: any;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled: boolean;
  isHomePage: boolean;
  cartItemCount: number;
}

const UserMenu = ({
  user,
  onSignOut,
  onLoginClick,
  isScrolled,
  isHomePage,
  cartItemCount
}: UserMenuProps) => {
  const { t } = useLanguage();
  
  const textColorClass = isHomePage && !isScrolled ? "text-black" : "text-black";

  if (!user) {
    return (
      <Button 
        variant="outline" 
        size="sm" 
        onClick={onLoginClick}
        className={`${textColorClass} border-gray-300 hover:border-red-600 hover:text-red-600`}
      >
        <User className="h-4 w-4 mr-2" />
        {t('login')}
      </Button>
    );
  }

  return (
    <div className="relative group">
      <button 
        type="button" 
        className={cn(
          "flex items-center gap-1 rounded-md px-2 py-1 text-sm transition-colors",
          isScrolled || !isHomePage
            ? "text-black hover:text-red-600 hover:bg-gray-100/80" 
            : "text-black hover:text-red-600 hover:bg-gray-100/30"
        )} 
        aria-expanded="false" 
        aria-haspopup="true"
      >
        <User className="h-4 w-4 mr-1" />
        <span className="hidden sm:inline font-medium">{user.name ? user.name : t('my_account')}</span>
        <ChevronDown className="h-4 w-4 ml-0.5" />
      </button>
      <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-50 transform opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 origin-top-right">
        <Link 
          to="/dashboard" 
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          {t('my_dashboard')}
        </Link>
        <Link 
          to="/mis-reservas" 
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          {t('my_reservations')}
        </Link>
        <Link 
          to="/carrito" 
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 relative"
        >
          {t('cart')}
          {cartItemCount > 0 && (
            <Badge className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-600">
              {cartItemCount}
            </Badge>
          )}
        </Link>
        <button 
          onClick={onSignOut} 
          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          {t('logout')}
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
