
import { Link } from "react-router-dom";
import { Flame, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function TopNav({ className }: { className?: string }) {
  return (
    <nav className={cn("flex items-center gap-x-3 lg:gap-x-4", className)}>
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
        <span className="ml-1 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3 mr-0.5" />
          Popular
        </span>
      </Link>
      <Link
        to="/tours/personalizado"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center bg-red-50 px-2 py-1 rounded-full"
        title="Tour Personalizado"
      >
        <Wand2 className="h-4 w-4 mr-1" />
        <span className="whitespace-nowrap">Tour Personalizado</span>
      </Link>
      <Link
        to="/servicios"
        className="text-sm font-medium transition-colors hover:text-red-600 hidden sm:block"
        title="Servicios"
      >
        Servicios
      </Link>
      <Link
        to="/experiencias"
        className="text-sm font-medium transition-colors hover:text-red-600 hidden sm:block"
        title="Experiencias"
      >
        Experiencias
      </Link>
      <Link
        to="/sobre-nosotros"
        className="hidden md:block text-sm font-medium transition-colors hover:text-red-600"
        title="Sobre Nosotros"
      >
        Sobre Nosotros
      </Link>
      <Link
        to="/contacto"
        className="hidden md:block text-sm font-medium transition-colors hover:text-red-600"
        title="Contacto"
      >
        Contacto
      </Link>
    </nav>
  );
}
