
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { t, getLocalizedPath } = useLanguage();
  
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to={getLocalizedPath("/tours/zurich")}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('tours.zurich')}
      >
        {t('tours.zurich')}
      </Link>
      <Link
        to={getLocalizedPath("/tours/alpes")}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('tours.alps')}
      >
        {t('tours.alps')}
      </Link>
      <Link
        to={getLocalizedPath("/tours/appenzell")}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('tours.appenzell')}
      >
        {t('tours.appenzell')}
      </Link>
      <Link
        to={getLocalizedPath("/tours/pack")}
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title={t('tours.pack')}
      >
        {t('tours.pack')}
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          {t('tours.popular')}
        </span>
      </Link>
      <Link
        to={getLocalizedPath("/tours/personalizado")}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('nav.customTour')}
      >
        {t('nav.customTour')}
      </Link>
    </nav>
  );
}
