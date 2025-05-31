
import React from "react";
import { cn } from "@/lib/utils";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  isHomePage?: boolean;
}

const PageLayout = ({ children, className, isHomePage = false }: PageLayoutProps) => {
  return (
    <div 
      className={cn(
        "min-h-screen w-full",
        // El homepage no necesita padding-top porque el header es transparente inicialmente
        // Aumentamos el padding para las otras páginas para asegurar que el contenido sea visible
        !isHomePage && "pt-32 md:pt-36",
        isHomePage ? "homepage-layout" : "page-layout",
        className
      )}
    >
      {children}
    </div>
  );
};

export default PageLayout;
