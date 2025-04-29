
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";

interface MainNavProps extends React.HTMLAttributes<HTMLElement> {
  isEnglish?: boolean;
  prefix?: string;
}

export function MainNav({
  className,
  isEnglish = false,
  prefix = '',
  ...props
}: MainNavProps) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to={`${prefix}/tours/zurich`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={isEnglish ? "Zurich Tour" : "Tour de Zúrich"}
      >
        {isEnglish ? "Zurich" : "Zúrich"}
      </Link>
      <Link
        to={`${prefix}/tours/alpes`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={isEnglish ? "Swiss Alps Tour" : "Tour de los Alpes Suizos"}
      >
        {isEnglish ? "Swiss Alps" : "Alpes Suizos"}
      </Link>
      <Link
        to={`${prefix}/tours/appenzell`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={isEnglish ? "Appenzell Tour" : "Tour de Appenzell"}
      >
        Appenzell
      </Link>
      <Link
        to={`${prefix}/tours/pack`}
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title={isEnglish ? "Promotional Tour Pack" : "Pack Promocional de Tours"}
      >
        {isEnglish ? "Promo Pack" : "Pack Promocional"}
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          {isEnglish ? "Most popular" : "Lo más deseado"}
        </span>
      </Link>
      <Link
        to={`${prefix}/tours/personalizado`}
        className="text-sm font-medium transition-colors hover:text-red-600"
        title={isEnglish ? "Create your custom tour" : "Crea tu tour a medida"}
      >
        {isEnglish ? "Custom Tour" : "Tour Personalizado"}
      </Link>
    </nav>
  );
}
