
import { Link } from "react-router-dom";
import { User, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LangContext";

interface UserMenuProps {
  user: any | null;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled: boolean;
  isHomePage: boolean;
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
  const { t } = useLanguage();
  
  const buttonColor = isScrolled || !isHomePage ? "text-gray-700 hover:text-red-600" : "text-black hover:text-red-600";

  return (
    <div className="flex items-center space-x-4">
      <Link to="/carrito" className="relative">
        <Button
          variant="ghost"
          size="icon"
          className={cn(buttonColor)}
          aria-label={t("cart")}
        >
          <ShoppingCart className="h-5 w-5" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {cartItemCount > 9 ? '9+' : cartItemCount}
            </span>
          )}
        </Button>
      </Link>
      
      {user ? (
        <div className="relative group">
          <Button
            variant="ghost"
            className={cn("flex items-center gap-2", buttonColor)}
            aria-label={t("account")}
          >
            <User className="h-5 w-5" />
            <span className="hidden md:inline">{t("my_profile")}</span>
          </Button>
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
            <Link to="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              {t("my_profile")}
            </Link>
            <Link to="/mis-reservas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              {t("my_reservations")}
            </Link>
            {user.user_metadata?.isAdmin && (
              <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                {t("dashboard")}
              </Link>
            )}
            <button onClick={onSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              {t("logout")}
            </button>
          </div>
        </div>
      ) : (
        <Button 
          variant="outline"
          size="sm" 
          onClick={onLoginClick}
          className="border-gray-300"
        >
          {t("login")}
        </Button>
      )}
    </div>
  );
};

export default UserMenu;
