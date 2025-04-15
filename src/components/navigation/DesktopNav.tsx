
import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Flame, HelpCircle, MessageSquareQuote, Users, Car, Info, Camera, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

type SubmenuItem = {
  path: string;
  textKey: string;
  icon?: React.ComponentType<{ className?: string }>;
};

type NavItem = {
  path: string;
  textKey: string;
  highlight?: boolean;
  submenu?: SubmenuItem[];
  icon?: React.ComponentType<{ className?: string }>;
  special?: boolean;
};

const navItems: NavItem[] = [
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

export function DesktopNav({
  className,
  isScrolled,
  isHomePage,
  navTextColor = "text-black",
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  isScrolled?: boolean;
  isHomePage?: boolean;
  navTextColor?: string;
}) {
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const { getLocalizedPath, t } = useLanguage();

  const handleMouseEnter = (path: string) => {
    setActiveSubmenu(path);
  };

  const handleMouseLeave = () => {
    setActiveSubmenu(null);
  };

  const textColorClass = isHomePage && !isScrolled ? "text-black" : navTextColor;

  return (
    <nav
      className={cn("flex items-center space-x-2 xl:space-x-4 2xl:space-x-8 flex-wrap justify-center", className)}
      {...props}
    >
      {navItems.map((item) => (
        <div 
          key={item.path}
          className="relative py-1"
          onMouseEnter={() => handleMouseEnter(item.path)}
          onMouseLeave={handleMouseLeave}
        >
          {item.special ? (
            <Link
              to={getLocalizedPath(item.path)}
              className={cn(
                "flex items-center text-sm font-medium transition-colors whitespace-nowrap px-3 py-1.5 rounded-full",
                "bg-gradient-to-r from-swiss-red-400 to-swiss-red-600 text-white hover:from-swiss-red-500 hover:to-swiss-red-700 shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
              )}
              aria-expanded={activeSubmenu === item.path}
              aria-haspopup={item.submenu ? "true" : "false"}
            >
              {item.icon && <item.icon className="mr-1 h-4 w-4" aria-hidden="true" />}
              <span className="font-bold">{t(item.textKey)}</span>
            </Link>
          ) : (
            <Link
              to={getLocalizedPath(item.path)}
              className={cn(
                "flex items-center text-sm font-medium transition-colors hover:text-red-600 whitespace-nowrap",
                textColorClass
              )}
              aria-expanded={activeSubmenu === item.path}
              aria-haspopup={item.submenu ? "true" : "false"}
            >
              {item.icon && <item.icon className="mr-1 h-4 w-4" aria-hidden="true" />}
              {t(item.textKey)}
              {item.highlight && (
                <span className="ml-1 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
                  <Flame className="h-3 w-3 mr-0.5" aria-hidden="true" />
                  <span>{t('tours.popular')}</span>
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
                  aria-labelledby={`${item.textKey}-menu-button`}
                >
                  <div className="absolute top-0 left-4 transform -translate-y-2 rotate-45 bg-white w-3 h-3 z-0"></div>
                  
                  <div className="relative z-10 rounded-md overflow-hidden">
                    <div className="bg-gradient-to-r from-red-500 to-red-600 py-2 px-4">
                      <h3 className="text-white text-sm font-medium">{t(item.textKey)}</h3>
                    </div>
                    <div className="bg-white py-1 max-h-[70vh] overflow-y-auto">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={getLocalizedPath(subItem.path)}
                          className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors"
                          role="menuitem"
                        >
                          {subItem.icon && <subItem.icon className="mr-2 h-4 w-4 text-gray-500" aria-hidden="true" />}
                          {t(subItem.textKey)}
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
