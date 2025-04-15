
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { User, ShoppingCart, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useOnClickOutside } from "@/hooks/use-click-outside";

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
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { getLocalizedPath, t } = useLanguage();
  
  useOnClickOutside(dropdownRef, () => setIsOpen(false));
  
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  
  const textColorClass = isHomePage && !isScrolled ? "text-black" : "text-black";
  
  return (
    <div className="flex items-center space-x-2 sm:space-x-4">
      <Link 
        to={getLocalizedPath("/carrito")} 
        className={cn(
          "relative p-0.5 rounded-full transition-colors hover:bg-gray-100", 
          textColorClass,
          "hover:text-red-600"
        )}
        aria-label={t('misc.cart')}
      >
        <ShoppingCart className={cn("h-5 w-5", textColorClass)} />
        {cartItemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            {cartItemCount}
          </span>
        )}
      </Link>
      
      {user ? (
        <div ref={dropdownRef} className="relative">
          <button
            onClick={toggleDropdown}
            className={cn(
              "flex items-center gap-1 py-1 px-1.5 rounded-full transition-colors",
              isOpen ? "bg-gray-100" : "",
              textColorClass,
              "hover:text-red-600"
            )}
            aria-expanded={isOpen}
            aria-haspopup="true"
          >
            <User className="h-5 w-5" />
            <span className="hidden md:inline text-sm font-medium">{t('user.myAccount')}</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform", 
              isOpen ? "rotate-180" : ""
            )} />
          </button>
          
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
              >
                <Link
                  to={getLocalizedPath("/perfil")}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600"
                  onClick={() => setIsOpen(false)}
                >
                  {t('user.profile')}
                </Link>
                <Link
                  to={getLocalizedPath("/mis-reservas")}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600"
                  onClick={() => setIsOpen(false)}
                >
                  {t('user.reservations')}
                </Link>
                {user.user_metadata?.isAdmin && (
                  <Link
                    to={getLocalizedPath("/dashboard")}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600"
                    onClick={() => setIsOpen(false)}
                  >
                    {t('user.dashboard')}
                  </Link>
                )}
                <button
                  onClick={() => {
                    onSignOut();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  {t('user.logout')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <Button 
          className="bg-red-600 hover:bg-red-700"
          size="sm"
          onClick={onLoginClick}
        >
          {t('user.login')}
        </Button>
      )}
    </div>
  );
};

export default UserMenu;
