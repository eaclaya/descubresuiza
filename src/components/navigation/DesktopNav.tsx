
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import { useLanguage } from "@/contexts/LangContext";

interface DesktopNavProps {
  isScrolled: boolean;
  isHomePage: boolean;
  navTextColor: string;
}

export function DesktopNav({
  isScrolled,
  isHomePage,
  navTextColor
}: DesktopNavProps) {
  const { t } = useLanguage();
  
  const linkClass = (isHomePage && !isScrolled) 
    ? `${navTextColor} hover:text-red-600` 
    : `${navTextColor} hover:text-red-600`;

  return (
    <nav className="flex items-center space-x-1 lg:space-x-2">
      <Link to="/" className={cn("px-2.5 py-1.5 text-sm font-medium transition-colors rounded-md", linkClass)}>
        {t("home")}
      </Link>
      
      <div className="relative group">
        <Link to="/tours" className={cn("px-2.5 py-1.5 text-sm font-medium transition-colors rounded-md flex items-center", linkClass)}>
          {t("tours")}
          <svg className="w-4 h-4 ml-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
        <div className="absolute left-0 mt-1 w-48 bg-white shadow-lg rounded-md overflow-hidden z-20 invisible group-hover:visible transform opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="p-1 bg-gradient-to-r from-red-50 to-white">
            <Link to="/tours/zurich" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("zurich_tour")}
            </Link>
            <Link to="/tours/alpes" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("swiss_alps_tour")}
              <Flame className="w-3 h-3 ml-2 text-red-600" />
            </Link>
            <Link to="/tours/appenzell" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("appenzell_tour")}
            </Link>
            <Link to="/tours/pack" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("promo_pack")}
            </Link>
            <div className="border-t border-gray-100 my-1"></div>
            <Link to="/tours/personalizado" className="flex items-center px-4 py-2 text-sm text-red-600 font-medium hover:bg-red-50 rounded-md">
              {t("custom_tour")}
            </Link>
          </div>
        </div>
      </div>
      
      <div className="relative group">
        <Link to="/servicios" className={cn("px-2.5 py-1.5 text-sm font-medium transition-colors rounded-md flex items-center", linkClass)}>
          {t("services")}
          <svg className="w-4 h-4 ml-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
        <div className="absolute left-0 mt-1 w-48 bg-white shadow-lg rounded-md overflow-hidden z-20 invisible group-hover:visible transform opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="p-1">
            <Link to="/servicios/traslados" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("transfers")}
            </Link>
            <Link to="/servicios/guias" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("tourist_guides")}
            </Link>
            <Link to="/servicios/fotografias" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("photo_sessions")}
            </Link>
            <Link to="/servicios/consultoria" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("travel_consulting")}
            </Link>
          </div>
        </div>
      </div>
      
      <Link to="/experiencias" className={cn("px-2.5 py-1.5 text-sm font-medium transition-colors rounded-md", linkClass)}>
        {t("experiences")}
      </Link>
      
      <div className="relative group">
        <Link to="/sobre-nosotros" className={cn("px-2.5 py-1.5 text-sm font-medium transition-colors rounded-md flex items-center", linkClass)}>
          {t("about")}
          <svg className="w-4 h-4 ml-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
        <div className="absolute left-0 mt-1 w-48 bg-white shadow-lg rounded-md overflow-hidden z-20 invisible group-hover:visible transform opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="p-1">
            <Link to="/nuestro-equipo" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("our_team")}
            </Link>
            <Link to="/testimonios" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("testimonials")}
            </Link>
            <Link to="/faq" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("faq")}
            </Link>
            <Link to="/flota" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md">
              {t("our_fleet")}
            </Link>
          </div>
        </div>
      </div>
      
      <Link to="/contacto" className={cn("px-2.5 py-1.5 text-sm font-medium transition-colors rounded-md", linkClass)}>
        {t("contact")}
      </Link>
    </nav>
  );
}
