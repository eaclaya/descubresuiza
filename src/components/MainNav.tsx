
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
        to="/tours"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title="Ver todos nuestros tours en Suiza"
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
        title="Nuestros servicios exclusivos"
      >
        Servicios
      </Link>
      <Link
        to="/tours/personalizado"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Crea tu tour a medida"
      >
        Tour Personalizado
      </Link>
      <Link
        to="/experiencias"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title="Descubre experiencias inolvidables en Suiza"
      >
        Experiencias
        <Compass className="h-3.5 w-3.5 ml-1" />
      </Link>
      <Link
        to="/experiencias/paisajes"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Majestuosos paisajes alpinos suizos"
      >
        Paisajes Alpinos
      </Link>
      <Link
        to="/experiencias/lagos"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Hermosos lagos cristalinos de Suiza"
      >
        Lagos
      </Link>
      <Link
        to="/experiencias/trenes"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Viajes en trenes panorámicos por Suiza"
      >
        Trenes
      </Link>
      <Link
        to="/experiencias/gastronomia"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title="Delicias de la gastronomía suiza"
      >
        Gastronomía
        <Coffee className="h-3.5 w-3.5 ml-1" />
      </Link>
      <Link
        to="/testimonios"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Opiniones de nuestros clientes"
      >
        Testimonios
      </Link>
      <Link
        to="/sobre-nosotros"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Conoce nuestro equipo"
      >
        Sobre Nosotros
      </Link>
      <Link
        to="/contacto"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Contáctanos"
      >
        Contacto
      </Link>
      <Link
        to="/blog"
        className="text-sm font-medium transition-colors hover:text-red-600"
        title="Artículos y consejos sobre Suiza"
      >
        Blog
      </Link>
      <Link
        to="/faq"
        className="text-sm font-medium transition-colors hover:text-red-600 flex items-center"
        title="Preguntas frecuentes"
      >
        FAQ
        <HelpCircle className="h-3.5 w-3.5 ml-1" />
      </Link>
    </nav>
  );
}
