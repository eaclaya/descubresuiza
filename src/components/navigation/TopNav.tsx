
import { Link } from "react-router-dom";
import { Flame, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

export function TopNav({ className, isTransparent = false }: { className?: string; isTransparent?: boolean }) {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  
  // Define base paths with language prefix
  const langPrefix = currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`;
  const homePath = langPrefix ? langPrefix : '/';
  const toursPath = `${langPrefix}/tours`;
  const customTourPath = `${langPrefix}/tours/personalizado`;
  const servicesPath = `${langPrefix}/servicios`;
  const experiencesPath = `${langPrefix}/experiencias`;
  const aboutPath = `${langPrefix}/sobre-nosotros`;
  const contactPath = `${langPrefix}/contacto`;

  const textColorClass = isTransparent ? "text-white" : "text-black";
  
  return (
    <nav 
      className={cn("flex items-center gap-x-3 lg:gap-x-4", className)}
      style={{
        backgroundColor: isTransparent ? 'transparent' : undefined,
        background: isTransparent ? 'none' : undefined
      }}
    >
      <Link
        to={homePath}
        className={cn("text-sm font-medium transition-colors hover:text-red-600", textColorClass)}
        title={t('navigation.home')}
      >
        {t('navigation.home')}
      </Link>
      <Link
        to={toursPath}
        className={cn("text-sm font-medium transition-colors hover:text-red-600 flex items-center", textColorClass)}
        title={t('navigation.tours')}
      >
        {t('navigation.tours')}
        <span className="ml-1 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          {t('navigation.popular')}
        </span>
      </Link>
      <Link
        to={customTourPath}
        className={cn("text-sm font-medium transition-colors hover:text-red-600 flex items-center bg-red-50 px-2 py-1 rounded-full", textColorClass)}
        title={t('navigation.customTour')}
      >
        <Wand2 className="h-4 w-4 mr-1" />
        <span className="whitespace-nowrap">{t('navigation.customTour')}</span>
      </Link>
      <Link
        to={servicesPath}
        className={cn("text-sm font-medium transition-colors hover:text-red-600 hidden sm:block", textColorClass)}
        title={t('navigation.services')}
      >
        {t('navigation.services')}
      </Link>
      <Link
        to={experiencesPath}
        className={cn("text-sm font-medium transition-colors hover:text-red-600 hidden sm:block", textColorClass)}
        title={t('navigation.experiences')}
      >
        {t('navigation.experiences')}
      </Link>
      <Link
        to={aboutPath}
        className={cn("hidden md:block text-sm font-medium transition-colors hover:text-red-600", textColorClass)}
        title={t('navigation.about')}
      >
        {t('navigation.about')}
      </Link>
      <Link
        to={contactPath}
        className={cn("hidden md:block text-sm font-medium transition-colors hover:text-red-600", textColorClass)}
        title={t('navigation.contact')}
      >
        {t('navigation.contact')}
      </Link>
    </nav>
  );
}
