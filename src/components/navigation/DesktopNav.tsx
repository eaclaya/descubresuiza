
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function DesktopNav({
  className,
  isScrolled,
  isHomePage,
  navTextColor = "text-black",
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  isScrolled?: boolean;
  isHomePage?: boolean;
  navTextColor?: string;
}) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <Link
        to="/"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Inicio
      </Link>
      <Link
        to="/experiencias"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Experiencias
      </Link>
      <Link
        to="/tours"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Tours
      </Link>
      <Link
        to="/servicios"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Servicios
      </Link>
      <Link
        to="/flota"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Flota
      </Link>
      <Link
        to="/blog"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Blog
      </Link>
      <Link
        to="/sobre-nosotros"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Sobre Nosotros
      </Link>
      <Link
        to="/contacto"
        className={cn(
          "text-sm font-medium transition-colors hover:text-red-600",
          isHomePage && !isScrolled ? "text-black" : navTextColor
        )}
      >
        Contacto
      </Link>
    </nav>
  );
}
