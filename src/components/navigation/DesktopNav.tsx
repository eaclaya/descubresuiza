
import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Flame, HelpCircle, MessageSquareQuote, Users, Car, Info, Camera, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

type SubmenuItem = {
  path: string;
  text: string;
  icon?: React.ComponentType<{ className?: string }>;
};

type NavItem = {
  path: string;
  text: string;
  highlight?: boolean;
  submenu?: SubmenuItem[];
  icon?: React.ComponentType<{ className?: string }>;
  special?: boolean;
};

const navItems: NavItem[] = [
  { path: "/", text: "Inicio" },
  { 
    path: "/tours", 
    text: "Tours",
    highlight: true,
    submenu: [
      { path: "/tours/zurich", text: "Zúrich" },
      { path: "/tours/alpes", text: "Alpes Suizos" },
      { path: "/tours/appenzell", text: "Appenzell" },
      { path: "/tours/pack", text: "Pack Promocional" }
    ]
  },
  { 
    path: "/tours/personalizado", 
    text: "Tour Personalizado", 
    icon: Wand2,
    special: true 
  },
  { 
    path: "/servicios", 
    text: "Servicios",
    submenu: [
      { path: "/servicios/traslados", text: "Traslados" },
      { path: "/servicios/guias", text: "Guías Turísticos" },
      { path: "/servicios/fotografias", text: "Sesiones Fotográficas", icon: Camera },
      { path: "/servicios/consultoria", text: "Consultoría de Viaje" }
    ] 
  },
  { 
    path: "/sobre-nosotros", 
    text: "Sobre Nosotros",
    icon: Info,
    submenu: [
      { path: "/nuestro-equipo", text: "Conoce a nuestro equipo", icon: Users },
      { path: "/testimonios", text: "Testimonios", icon: MessageSquareQuote },
      { path: "/faq", text: "FAQ", icon: HelpCircle },
      { path: "/flota", text: "Nuestra Flota", icon: Car }
    ]
  },
  { path: "/experiencias", text: "Experiencias en Suiza" },
  { path: "/contacto", text: "Contacto" }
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
  const { getLocalizedPath } = useLanguage();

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
              <span className="font-bold">{item.text}</span>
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
              {item.text}
              {item.highlight && (
                <span className="ml-1 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
                  <Flame className="h-3 w-3 mr-0.5" aria-hidden="true" />
                  <span>Popular</span>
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
                          to={getLocalizedPath(subItem.path)}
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
