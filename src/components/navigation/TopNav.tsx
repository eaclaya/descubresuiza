
import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export function TopNav({ className }: { className?: string }) {
  return (
    <nav className={cn("flex items-center space-x-3 lg:space-x-6", className)}>
      <Link
        to="/"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Inicio"
      >
        Inicio
      </Link>
      <Link
        to="/tours"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title="Tours"
      >
        Tours
        <span className="ml-1.5 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          Popular
        </span>
      </Link>
      <Link
        to="/servicios"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Servicios"
      >
        Servicios
      </Link>
      <Link
        to="/experiencias"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Experiencias"
      >
        Experiencias
      </Link>
      <Link
        to="/sobre-nosotros"
        className="hidden sm:block text-sm font-medium transition-colors hover:text-red-600"
        title="Sobre Nosotros"
      >
        Sobre Nosotros
      </Link>
      <Link
        to="/contacto"
        className="hidden sm:block text-sm font-medium transition-colors hover:text-red-600"
        title="Contacto"
      >
        Contacto
      </Link>
    </nav>
  );
}
