
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

export interface MainNavProps {
  className?: string;
}

export function MainNav({
  className,
  ...props
}: MainNavProps) {
  const { t, currentLanguage } = useTranslation();
  
  const prefix = currentLanguage === 'es' ? '' : `/${currentLanguage}`;
  
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to={`${prefix}/tours/zurich`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Tour de Zúrich"
      >
        Zürich
      </Link>
      <Link
        to={`${prefix}/tours/alpes`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={currentLanguage === 'es' ? "Tour de los Alpes Suizos" : "Swiss Alps Tour"}
      >
        {currentLanguage === 'es' ? "Alpes Suizos" : "Swiss Alps"}
      </Link>
      <Link
        to={`${prefix}/tours/appenzell`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Tour de Appenzell"
      >
        Appenzell
      </Link>
      <Link
        to={`${prefix}/tours/pack`}
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title={currentLanguage === 'es' ? "Pack Promocional de Tours" : "Promotional Tour Package"}
      >
        {currentLanguage === 'es' ? "Pack Promocional" : "Promo Pack"}
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          {currentLanguage === 'es' ? "Lo más deseado" : "Most wanted"}
        </span>
      </Link>
      <Link
        to={`${prefix}/tours/personalizado`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={currentLanguage === 'es' ? "Crea tu tour a medida" : "Create your custom tour"}
      >
        {currentLanguage === 'es' ? "Tour Personalizado" : "Custom Tour"}
      </Link>
    </nav>
  );
}
