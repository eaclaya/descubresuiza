
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { User, ShoppingCart, LogOut, Home, Map, Camera, Users, MessageSquare, HelpCircle, Phone, Settings, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/i18n/LangContext";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick: () => void;
  onDashboardClick: () => void;
  onSignOutClick: () => void;
  user: any;
  cartItemCount: number;
}

const MobileNav = ({
  isOpen,
  onClose,
  onLoginClick,
  onDashboardClick,
  onSignOutClick,
  user,
  cartItemCount,
}: MobileNavProps) => {
  const { t, currentLanguage } = useLanguage();

  const navItems = [
    { href: "/", label: t('home'), icon: <Home className="h-5 w-5" /> },
    { href: "/tours", label: t('tours'), icon: <Map className="h-5 w-5" /> },
    { href: "/experiencias", label: t('experiences'), icon: <Camera className="h-5 w-5" /> },
    { href: "/servicios", label: t('services'), icon: <Settings className="h-5 w-5" /> },
    { href: "/sobre-nosotros", label: t('about_us'), icon: <Users className="h-5 w-5" /> },
    { href: "/testimonios", label: t('testimonials'), icon: <MessageSquare className="h-5 w-5" /> },
    { href: "/faq", label: t('faq'), icon: <HelpCircle className="h-5 w-5" /> },
    { href: "/contacto", label: t('contact'), icon: <Phone className="h-5 w-5" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 bg-black/70"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 20 }}
        className="absolute top-0 right-0 bottom-0 w-72 bg-white shadow-xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-100"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              {t('home')}
            </h3>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 hover:text-red-600"
                  onClick={onClose}
                >
                  {item.icon}
                  <span className="ml-3">{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <Separator className="my-4" />

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-3">
              {t('language') || "Idioma"}
            </h3>
            <div className="px-3">
              <LanguageSelector isScrolled={true} isHomePage={false} />
            </div>
          </div>

          <Separator className="my-4" />

          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-3">
              {t('account') || "Cuenta"}
            </h3>
            <div className="space-y-1">
              {user ? (
                <>
                  <div className="px-3 py-2">
                    <p className="font-medium text-sm">
                      {user.email || user.displayName}
                    </p>
                  </div>
                  <Link
                    to="/dashboard"
                    className="flex items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 hover:text-red-600"
                    onClick={() => {
                      onDashboardClick();
                      onClose();
                    }}
                  >
                    <User className="h-5 w-5" />
                    <span className="ml-3">{t('my_dashboard')}</span>
                  </Link>
                  <Link
                    to="/mis-reservas"
                    className="flex items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 hover:text-red-600"
                    onClick={onClose}
                  >
                    <Calendar className="h-5 w-5" />
                    <span className="ml-3">{t('my_reservations')}</span>
                  </Link>
                  <Link
                    to="/carrito"
                    className="flex items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 hover:text-red-600"
                    onClick={onClose}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span className="ml-3">{t('cart') || "Carrito"}</span>
                    {cartItemCount > 0 && (
                      <Badge className="ml-auto bg-red-600">
                        {cartItemCount}
                      </Badge>
                    )}
                  </Link>
                  <button
                    onClick={() => {
                      onSignOutClick();
                      onClose();
                    }}
                    className="flex w-full items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 hover:text-red-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="ml-3">{t('logout')}</span>
                  </button>
                </>
              ) : (
                <Button
                  onClick={() => {
                    onLoginClick();
                    onClose();
                  }}
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  {t('login')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MobileNav;
