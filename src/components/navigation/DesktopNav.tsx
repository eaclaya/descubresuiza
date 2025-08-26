
import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Flame, HelpCircle, MessageSquareQuote, Users, Car, Info, Camera, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

type SubmenuItem = {
  path: string;
  text: string;
  translationKey?: string;
  icon?: React.ComponentType<{ className?: string }>;
};

type NavItem = {
  path: string;
  text: string;
  translationKey?: string;
  highlight?: boolean;
  submenu?: SubmenuItem[];
  icon?: React.ComponentType<{ className?: string }>;
  special?: boolean;
};

export function DesktopNav({
  className,
  isScrolled,
  isHomePage,
  navTextColor = "text-black",
  isTransparent = false,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  isScrolled?: boolean;
  isHomePage?: boolean;
  navTextColor?: string;
  isTransparent?: boolean;
}) {
  const { t } = useTranslation();
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const handleMouseEnter = (path: string) => {
    setActiveSubmenu(path);
  };

  const handleMouseLeave = () => {
    setActiveSubmenu(null);
  };

  const textColorClass = isTransparent ? "text-white" : navTextColor;
  
  // Define navigation items with translation keys
  const navItems: NavItem[] = [
    { path: "/", text: t('navigation.home'), translationKey: 'navigation.home' },
    { 
      path: "/tours", 
      text: t('navigation.tours'),
      translationKey: 'navigation.tours',
      highlight: true,
      submenu: [
        { path: "/tours/zurich", text: t('tours.zurich'), translationKey: 'tours.zurich' },
        { path: "/tours/alpes", text: t('tours.alps'), translationKey: 'tours.alps' },
        { path: "/tours/appenzell", text: t('tours.appenzell'), translationKey: 'tours.appenzell' },
        { path: "/tours/pack", text: t('tours.combined'), translationKey: 'tours.combined' }
      ]
    },
    { 
      path: "/tours/personalizado", 
      text: t('navigation.customTour'),
      translationKey: 'navigation.customTour',
      icon: Wand2,
      special: true 
    },
    { 
      path: "/servicios", 
      text: t('navigation.services'),
      translationKey: 'navigation.services',
      submenu: [
        { path: "/servicios/traslados", text: t('servicesMenu.transfers'), translationKey: 'servicesMenu.transfers' },
        { path: "/servicios/guias", text: t('servicesMenu.guides'), translationKey: 'servicesMenu.guides' },
        { path: "/servicios/fotografias", text: t('servicesMenu.photoSessions'), translationKey: 'servicesMenu.photoSessions', icon: Camera }
      ] 
    },
    { 
      path: "/sobre-nosotros", 
      text: t('navigation.about'),
      translationKey: 'navigation.about',
      icon: Info,
      submenu: [
        // { path: "/nuestro-equipo", text: t('aboutMenu.team'), translationKey: 'aboutMenu.team', icon: Users }, // Temporalmente oculto
        { path: "/testimonios", text: t('aboutMenu.testimonials'), translationKey: 'aboutMenu.testimonials', icon: MessageSquareQuote },
        { path: "/faq", text: t('aboutMenu.faq'), translationKey: 'aboutMenu.faq', icon: HelpCircle },
        { path: "/flota", text: t('aboutMenu.fleet'), translationKey: 'aboutMenu.fleet', icon: Car }
      ]
    },
    { path: "/experiencias", text: t('navigation.experiences'), translationKey: 'navigation.experiences' },
    { path: "/contacto", text: t('navigation.contact'), translationKey: 'navigation.contact' }
  ];

  return (
    <nav
      className={cn("flex items-center gap-x-1 xl:gap-x-2 2xl:gap-x-4 flex-nowrap justify-center", className)}
      style={{
        backgroundColor: isTransparent ? 'transparent' : undefined,
        background: isTransparent ? 'none' : undefined
      }}
      {...props}
    >
      {navItems.map((item) => (
        <div 
          key={item.path}
          className="relative py-1"
          onMouseEnter={() => handleMouseEnter(item.path)}
          onMouseLeave={handleMouseLeave}
          style={{
            backgroundColor: isTransparent ? 'transparent' : undefined,
            background: isTransparent ? 'none' : undefined
          }}
        >
          {item.special ? (
            <Link
              to={item.path}
              className={cn(
                "flex items-center text-sm font-medium transition-colors whitespace-nowrap px-2 py-1.5 rounded-full",
                "bg-gradient-to-r from-swiss-red-400 to-swiss-red-600 text-white hover:from-swiss-red-500 hover:to-swiss-red-700 shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
              )}
              aria-expanded={activeSubmenu === item.path}
              aria-haspopup={item.submenu ? "true" : "false"}
            >
              {item.icon && <item.icon className="mr-1 h-4 w-4" aria-hidden="true" />}
              <span className="font-bold">{item.text}</span>
            </Link>
          ) : (
            <Link
              to={item.path}
              className={cn(
                "flex items-center text-sm font-medium transition-colors hover:text-red-600 whitespace-nowrap px-1",
                textColorClass
              )}
              aria-expanded={activeSubmenu === item.path}
              aria-haspopup={item.submenu ? "true" : "false"}
            >
              {item.icon && <item.icon className="mr-1 h-4 w-4" aria-hidden="true" />}
              <span className="truncate">{item.text}</span>
              {item.highlight && (
                <span className="ml-1 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
                  <Flame className="h-3 w-3 mr-0.5" aria-hidden="true" />
                  <span>{t('navigation.popular')}</span>
                </span>
              )}
              {item.submenu && (
                <ChevronDown 
                  className={cn(
                    "ml-1 h-4 w-4 transition-transform duration-200",
                    activeSubmenu === item.path && "rotate-180",
                    textColorClass
                  )} 
                  aria-hidden="true"
                />
              )}
            </Link>
          )}
          
          {item.submenu && (
            <AnimatePresence>
              {activeSubmenu === item.path && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg z-50 py-1"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby={`${item.text}-menu-button`}
                >
                  <div className="absolute top-0 left-4 transform -translate-y-2 rotate-45 bg-white w-3 h-3 z-0"></div>
                  
                  <div className="relative z-10 rounded-md overflow-hidden">
                    <div className="bg-gradient-to-r from-red-500 to-red-600 py-2 px-4">
                      <h3 className="text-white text-sm font-medium">{item.text}</h3>
                    </div>
                    <div className="bg-white py-1 max-h-[70vh] overflow-y-auto">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors"
                          role="menuitem"
                        >
                          {subItem.icon && <subItem.icon className="mr-2 h-4 w-4 text-gray-500" aria-hidden="true" />}
                          {subItem.text}
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      ))}
    </nav>
  );
}
