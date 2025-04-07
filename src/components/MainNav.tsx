
import React from "react";
import { cn } from "@/lib/utils";
import NavLink from "@/components/navigation/NavLink";

interface MainNavProps extends React.HTMLAttributes<HTMLElement> {
  isWhite?: boolean;
}

export function MainNav({
  className,
  isWhite = false,
  ...props
}: MainNavProps) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6", className)}
      {...props}
    >
      <NavLink to="/" isWhite={isWhite}>
        Inicio
      </NavLink>
      <NavLink to="/experiencias" isWhite={isWhite}>
        Experiencias
      </NavLink>
      <NavLink to="/tours" isWhite={isWhite}>
        Tours
      </NavLink>
      <NavLink to="/servicios" isWhite={isWhite}>
        Servicios
      </NavLink>
      <NavLink to="/flota" isWhite={isWhite}>
        Flota
      </NavLink>
      <NavLink to="/blog" isWhite={isWhite}>
        Blog
      </NavLink>
      <NavLink to="/sobre-nosotros" isWhite={isWhite}>
        Sobre Nosotros
      </NavLink>
      <NavLink to="/contacto" isWhite={isWhite}>
        Contacto
      </NavLink>
    </nav>
  );
}

export default MainNav;
