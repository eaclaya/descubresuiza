
import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Flame, HelpCircle, MessageSquareQuote, Users, Car, Info, Camera, Map, Utensils, Mountain, Landmark, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
      { path: "/tours/pack", text: "Pack Promocional" },
      { path: "/tours/personalizado", text: "Tour Personalizado" }
    ]
  },
  { 
    path: "/servicios", 
    text: "Servicios",
    submenu: [
      { path: "/servicios/traslados", text: "Traslados" },
      { path: "/servicios/guias", text: "Guías Turísticos" },
      { path: "/servicios/fotografias", text: "Sesiones Fotográficas", icon: Camera },
      { path: "/servicios/consultoria", text: "Consultoría de Viaje" },
      { path: "/experiencias", text: "Experiencias", icon: Mountain },
      { path: "/experiencias/lagos", text: "Lagos Cristalinos", icon: Map },
      { path: "/experiencias/trenes", text: "Trenes Panorámicos", icon: Landmark },
      { path: "/experiencias/paisajes", text: "Paisajes Alpinos", icon: Mountain },
      { path: "/experiencias/gastronomia", text: "Gastronomía Local", icon: Utensils },
      { path: "/experiencias/cultura", text: "Cultura y Tradiciones", icon: Music }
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
  { path: "/blog", text: "Blog" },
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

  const handleMouseEnter = (path: string) => {
    setActiveSubmenu(path);
  };

  const handleMouseLeave = () => {
    setActiveSubmenu(null);
  };

  const textColorClass = isHomePage && !isScrolled ? "text-black" : navTextColor;

  return (
    <nav
      className={cn("hidden lg:flex items-center space-x-4 lg:space-x-8 flex-wrap justify-center", className)}
      {...props}
    >
      {navItems.map((item) => (
        <div 
          key={item.path}
          className="relative py-1"
          onMouseEnter={() => handleMouseEnter(item.path)}
          onMouseLeave={handleMouseLeave}
        >
          <Link
            to={item.path}
            className={cn(
              "flex items-center text-sm font-medium transition-colors hover:text-red-600 whitespace-nowrap",
              textColorClass
            )}
          >
            {item.icon && <item.icon className="mr-1.5 h-4 w-4" />}
            {item.text}
            {item.highlight && (
              <span className="ml-1.5 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
                <Flame className="h-3 w-3 mr-0.5" />
                Popular
              </span>
            )}
            {item.submenu && (
              <ChevronDown 
                className={cn(
                  "ml-1 h-4 w-4 transition-transform duration-200",
                  activeSubmenu === item.path && "rotate-180",
                  textColorClass
                )} 
              />
            )}
          </Link>
          
          {item.submenu && (
            <AnimatePresence>
              {activeSubmenu === item.path && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg z-50 py-1"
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
                        >
                          {subItem.icon && <subItem.icon className="mr-2 h-4 w-4 text-gray-500" />}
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
