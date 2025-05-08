
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame, Wand2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { t } = useTranslation();
  
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to="/tours/zurich"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('tours.zurich')}
      >
        {t('tours.zurich')}
      </Link>
      <Link
        to="/tours/alpes"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('tours.alps')}
      >
        {t('tours.alps')}
      </Link>
      <Link
        to="/tours/appenzell"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={t('tours.appenzell')}
      >
        {t('tours.appenzell')}
      </Link>
      <Link
        to="/tours/pack"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title={t('tours.combined')}
      >
        {t('tours.combined')}
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          {t('navigation.recommended')}
        </span>
      </Link>
      <Link
        to="/tours/personalizado"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center whitespace-nowrap"
        title={t('navigation.customTour')}
      >
        <Wand2 className="h-4 w-4 mr-1 hidden sm:block" />
        {t('navigation.customTour')}
      </Link>
    </nav>
  );
}
