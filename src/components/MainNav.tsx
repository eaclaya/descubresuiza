
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";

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
        to="/tours"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
      >
        Tours
        <span className="ml-2 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          Lo más deseado
        </span>
      </Link>
      <Link
        to="/servicios"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Servicios
      </Link>
      <Link
        to="/sobre-nosotros"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Sobre Nosotros
      </Link>
      <Link
        to="/contacto"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Contacto
      </Link>
      <Link
        to="/flota"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Flota
      </Link>
      <Link
        to="/experiencias"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Experiencias
      </Link>
      <Link
        to="/blog"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Blog
      </Link>
      <Link
        to="/"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Inicio
      </Link>
    </nav>
  );
}
