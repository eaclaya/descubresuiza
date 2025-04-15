
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LangContext";

interface DesktopNavProps {
  isScrolled: boolean;
  isHomePage: boolean;
  navTextColor: string;
}

export function DesktopNav({
  isScrolled,
  isHomePage,
  navTextColor,
}: DesktopNavProps) {
  const { t } = useLanguage();

  const navItems = [
    { href: "/", label: t('home') },
    { href: "/tours", label: t('tours') },
    { href: "/experiencias", label: t('experiences') },
    {
      href: "/sobre-nosotros",
      label: t('about_us'),
      submenu: [
        { href: "/nuestro-equipo", label: t('team') },
        { href: "/testimonios", label: t('testimonials') },
        { href: "/faq", label: t('faq') },
      ],
    },
    {
      href: "/servicios",
      label: t('services'),
      submenu: [
        { href: "/flota", label: t('fleet') },
        { href: "/servicios/traslados", label: "Traslados" },
        { href: "/servicios/fotografias", label: "Fotografías" },
        { href: "/servicios/consultoria", label: "Consultoría" },
        { href: "/servicios/guias", label: "Guías" },
      ],
    },
    { href: "/contacto", label: t('contact') },
  ];

  return (
    <nav className="flex items-center space-x-0.5 md:space-x-2">
      {navItems.map((item, index) => (
        <div key={item.href} className="relative group">
          <Link to={item.href}>
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div
                className={cn(
                  "px-2 py-2 text-sm font-medium transition-colors rounded-md",
                  navTextColor,
                  "hover:text-red-600",
                  isScrolled ? "hover:bg-gray-100/80" : "hover:bg-gray-100/30"
                )}
                aria-expanded={item.submenu ? "false" : undefined}
                aria-haspopup={item.submenu ? "true" : undefined}
              >
                {item.label}
                {item.submenu && (
                  <span className="ml-1">
                    <svg
                      className="inline-block w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                )}
              </div>
            </motion.div>
          </Link>
          {/* Submenu */}
          {item.submenu && (
            <div className="absolute left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-50 transform opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 origin-top-left">
              {item.submenu.map((subItem) => (
                <Link
                  key={subItem.href}
                  to={subItem.href}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {subItem.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
