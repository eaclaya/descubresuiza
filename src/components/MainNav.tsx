
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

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
        to="/"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Inicio
      </Link>
      <Link
        to="/experiencias"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Experiencias
      </Link>
      <Link
        to="/tours"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Tours
      </Link>
      <Link
        to="/servicios"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Servicios
      </Link>
      <Link
        to="/flota"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Flota
      </Link>
      <Link
        to="/blog"
        className="text-sm font-medium transition-colors hover:text-red-600"
      >
        Blog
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
    </nav>
  );
}
