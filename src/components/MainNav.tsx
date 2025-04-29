
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { currentLanguage, t } = useTranslation();

  // Generate paths based on current language
  const zurichPath = currentLanguage === 'es' ? '/tours/zurich' : '/en/tours/zurich';
  const alpesPath = currentLanguage === 'es' ? '/tours/alpes' : '/en/tours/swiss-alps';
  const appenzellPath = currentLanguage === 'es' ? '/tours/appenzell' : '/en/tours/appenzell';
  const packPath = currentLanguage === 'es' ? '/tours/pack' : '/en/tours/pack';
  const customTourPath = currentLanguage === 'es' ? '/tours/personalizado' : '/en/tours/custom';

  // Translations for tour titles
  const mostDesired = currentLanguage === 'es' ? 'Lo más deseado' : 'Most popular';

  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to={zurichPath}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t.tours.tourTypes.zurich}
      >
        {t.tours.tourTypes.zurich === 'Zurich Tour' ? 'Zurich' : 'Zúrich'}
      </Link>
      <Link
        to={alpesPath}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t.tours.tourTypes.alpes}
      >
        {t.tours.tourTypes.alpes === 'Swiss Alps Tour' ? 'Swiss Alps' : 'Alpes Suizos'}
      </Link>
      <Link
        to={appenzellPath}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t.tours.tourTypes.appenzell}
      >
        Appenzell
      </Link>
      <Link
        to={packPath}
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title={t.tours.tourTypes.pack}
      >
        {t.tours.tourTypes.pack === 'Promotional Pack' ? 'Promo Pack' : 'Pack Promocional'}
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          {mostDesired}
        </span>
      </Link>
      <Link
        to={customTourPath}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t.tours.tourTypes.personalizado}
      >
        {t.tours.tourTypes.personalizado === 'Custom Tour' ? 'Custom Tour' : 'Tour Personalizado'}
      </Link>
    </nav>
  );
}
