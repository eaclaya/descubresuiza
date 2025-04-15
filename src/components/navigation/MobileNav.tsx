
import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { User, ShoppingCart, ChevronDown, Globe, Flame, HelpCircle, MessageSquareQuote, Info, Users, Car, Camera, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage, Language } from "@/context/LanguageContext";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick: () => void;
  onDashboardClick: () => void;
  onSignOutClick: () => void;
  user: any | null;
  cartItemCount?: number;
}

interface NavLinkItem {
  path: string;
  textKey: string;
  highlight?: boolean;
  submenu?: NavLinkItem[];
  icon?: React.ComponentType<{ className?: string }>;
  special?: boolean;
}

const MobileNav = ({
  isOpen,
  onClose,
  onLoginClick,
  onDashboardClick,
  onSignOutClick,
  user,
  cartItemCount = 0
}: MobileNavProps) => {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const { currentLanguage, changeLanguage, languages, getLocalizedPath, t } = useLanguage();
  
  const toggleSubmenu = (path: string) => {
    setOpenSubmenu(openSubmenu === path ? null : path);
  };

  const handleLanguageChange = (lang: Language) => {
    changeLanguage(lang);
  };

  const navLinks: NavLinkItem[] = [
    { path: "/", textKey: "nav.home" },
    { 
      path: "/tours", 
      textKey: "nav.tours",
      highlight: true,
      submenu: [
        { path: "/tours/zurich", textKey: "tours.zurich" },
        { path: "/tours/alpes", textKey: "tours.alps" },
        { path: "/tours/appenzell", textKey: "tours.appenzell" },
        { path: "/tours/pack", textKey: "tours.pack" }
      ]
    },
    { 
      path: "/tours/personalizado", 
      textKey: "nav.customTour", 
      icon: Wand2,
      special: true 
    },
    { 
      path: "/servicios", 
      textKey: "nav.services",
      submenu: [
        { path: "/servicios/traslados", textKey: "services.transfers" },
        { path: "/servicios/guias", textKey: "services.guides" },
        { path: "/servicios/fotografias", textKey: "services.photography", icon: Camera },
        { path: "/servicios/consultoria", textKey: "services.consulting" }
      ] 
    },
    { 
      path: "/sobre-nosotros", 
      textKey: "nav.about",
      icon: Info,
      submenu: [
        { path: "/nuestro-equipo", textKey: "about.team", icon: Users },
        { path: "/testimonios", textKey: "about.testimonials", icon: MessageSquareQuote },
        { path: "/faq", textKey: "about.faq", icon: HelpCircle },
        { path: "/flota", textKey: "about.fleet", icon: Car }
      ]
    },
    { path: "/experiencias", textKey: "nav.experiences" },
    { path: "/contacto", textKey: "nav.contact" }
  ];

  return (
    <motion.div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{ height: '100%', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <motion.div 
        className="fixed inset-y-0 right-0 max-w-full w-[85%] sm:w-[400px] bg-white shadow-xl overflow-y-auto flex-1"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.3 }}
        style={{ height: '100%', maxHeight: '100vh' }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <h5 className="text-xl font-semibold text-black">{t('misc.menu') || 'Menú'}</h5>
            <button 
              onClick={onClose} 
              className="p-2 rounded-full hover:bg-gray-100 text-gray-700" 
              aria-label={t('misc.closeMenu') || 'Cerrar menú'}
            >
              <span className="sr-only">{t('misc.closeMenu') || 'Cerrar menú'}</span>
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <div key={link.path} className="border-b border-gray-100">
                  {link.submenu ? (
                    <>
                      <div className="flex items-center">
                        <Link 
                          to={getLocalizedPath(link.path)} 
                          className="flex-grow py-3 px-4 text-left text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-150"
                          onClick={onClose}
                        >
                          <div className="flex items-center">
                            {link.icon && <link.icon className="mr-3 h-5 w-5 text-gray-600" />}
                            <span className="text-base font-medium text-black">{t(link.textKey)}</span>
                            {link.highlight && (
                              <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
                                <Flame className="h-3 w-3 mr-0.5" />
                                {t('tours.popular')}
                              </span>
                            )}
                          </div>
                        </Link>
                        <button 
                          className="p-2 mr-2 rounded-full hover:bg-gray-100 transition-colors duration-150"
                          onClick={() => toggleSubmenu(link.path)}
                          aria-expanded={openSubmenu === link.path}
                          aria-label={openSubmenu === link.path ? `${t('misc.closeSubmenu')} ${t(link.textKey)}` : `${t('misc.openSubmenu')} ${t(link.textKey)}`}
                        >
                          <ChevronDown 
                            className={cn(
                              "h-5 w-5 transition-transform duration-200 text-gray-500",
                              openSubmenu === link.path ? "rotate-180" : ""
                            )}
                          />
                        </button>
                      </div>
                      
                      <AnimatePresence>
                        {openSubmenu === link.path && link.submenu && (
                          <motion.div 
                            className="ml-4 space-y-1 mt-1 mb-2"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            {link.submenu.map(subItem => (
                              <Link 
                                key={subItem.path}
                                to={getLocalizedPath(subItem.path)} 
                                className="flex items-center py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 hover:text-red-600 rounded-md"
                                onClick={onClose}
                              >
                                {subItem.icon && <subItem.icon className="mr-2 h-4 w-4 text-gray-500" />}
                                {t(subItem.textKey)}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : link.special ? (
                    <Link 
                      to={getLocalizedPath(link.path)} 
                      className="flex items-center py-3 px-4 my-2 text-base font-bold text-white bg-gradient-to-r from-swiss-red-400 to-swiss-red-600 hover:from-swiss-red-500 hover:to-swiss-red-700 shadow-md rounded-lg transition-all duration-150"
                      onClick={onClose}
                    >
                      {link.icon && <link.icon className="mr-3 h-5 w-5 text-white" />}
                      {t(link.textKey)}
                    </Link>
                  ) : (
                    <Link 
                      to={getLocalizedPath(link.path)} 
                      className="flex items-center py-3 px-4 text-base font-medium text-black hover:bg-gray-50 hover:text-red-600 rounded-lg transition-colors duration-150"
                      onClick={onClose}
                    >
                      {link.icon && <link.icon className="mr-3 h-5 w-5 text-gray-600" />}
                      {t(link.textKey)}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="mb-4">
              <div className="flex items-center mb-2">
                <Globe className="h-5 w-5 text-gray-600 mr-3" />
                <span className="text-base font-medium text-black">{t('misc.language')}</span>
              </div>
              {languages && (
                <div className="grid grid-cols-3 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      className={cn(
                        "py-2 px-3 text-sm rounded-md transition-colors",
                        currentLanguage.code === lang.code 
                          ? "bg-red-600 text-white" 
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      )}
                      onClick={() => handleLanguageChange(lang)}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <Link 
                to={getLocalizedPath("/carrito")}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                onClick={onClose}
              >
                <div className="flex items-center">
                  <ShoppingCart className="h-5 w-5 text-gray-600 mr-3" />
                  <span className="text-base font-medium text-black">{t('misc.cart')}</span>
                </div>
                {cartItemCount > 0 && (
                  <span className="bg-red-600 text-white rounded-full text-xs w-6 h-6 flex items-center justify-center font-medium">
                    {cartItemCount}
                  </span>
                )}
              </Link>
              
              {user ? (
                <>
                  <a 
                    href="#"
                    className="flex items-center justify-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      onDashboardClick();
                      onClose();
                    }}
                  >
                    <User className="h-5 w-5 mr-3 text-gray-600" />
                    <span className="text-base font-medium text-black">{t('user.myAccount')}</span>
                  </a>
                  <button 
                    className="w-full flex items-center justify-center p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors text-red-600 text-base font-medium"
                    onClick={() => {
                      onSignOutClick();
                      onClose();
                    }}
                  >
                    {t('user.logout')}
                  </button>
                </>
              ) : (
                <Button 
                  onClick={() => {
                    onLoginClick();
                    onClose();
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white p-3 h-auto text-base font-medium rounded-lg flex items-center justify-center"
                >
                  <User className="h-5 w-5 mr-2" />
                  {t('user.login')}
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
