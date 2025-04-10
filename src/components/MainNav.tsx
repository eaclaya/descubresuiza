
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame, HelpCircle, Compass, Coffee } from "lucide-react";

export function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to="/tours/zurich"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Tour de Zúrich"
      >
        Zúrich
      </Link>
      <Link
        to="/tours/alpes"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Tour de los Alpes Suizos"
      >
        Alpes Suizos
      </Link>
      <Link
        to="/tours/appenzell"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Tour de Appenzell"
      >
        Appenzell
      </Link>
      <Link
        to="/tours/pack"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title="Pack Promocional de Tours"
      >
        Pack Promocional
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          Lo más deseado
        </span>
      </Link>
      <Link
        to="/tours/personalizado"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Crea tu tour a medida"
      >
        Tour Personalizado
      </Link>
    </nav>
  );
}
