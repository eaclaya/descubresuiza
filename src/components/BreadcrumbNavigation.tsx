
import React from "react";
import { useLocation, Link } from "react-router-dom";
import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { Home } from "lucide-react";

interface RouteMapping {
  [key: string]: string;
}

const BreadcrumbNavigation = () => {
  // Commenting out the breadcrumb functionality to hide it on all pages
  return null; // Don't render the breadcrumb navigation at all
  
  /* Original code kept for reference
  const location = useLocation();
  const pathNames = location.pathname.split('/').filter((path) => path);
  
  // Mapeo de rutas a nombres amigables
  const routeMapping: RouteMapping = {
    'tours': 'Tours',
    'servicios': 'Servicios',
    'experiencias': 'Experiencias',
    'testimonios': 'Testimonios',
    'sobre-nosotros': 'Sobre Nosotros',
    'contacto': 'Contacto',
    'blog': 'Blog',
    'faq': 'FAQ',
    'personalizado': 'Tour Personalizado',
    'zurich': 'Tour de Zúrich',
    'alpes': 'Tour por los Alpes',
    'appenzell': 'Tour de Appenzell',
    'pack': 'Pack de Tours',
    'paisajes': 'Paisajes Alpinos',
    'lagos': 'Lagos Cristalinos',
    'trenes': 'Trenes Panorámicos',
    'gastronomia': 'Gastronomía',
  };
  
  // Si estamos en la página de inicio, no mostramos el breadcrumb
  if (pathNames.length === 0) {
    return null;
  }
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-4 mb-2">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/" title="Ir a la página de inicio">
                <Home className="h-4 w-4" />
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          
          {pathNames.map((name, index) => {
            const routeTo = `/${pathNames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathNames.length - 1;
            const displayName = routeMapping[name] || name.charAt(0).toUpperCase() + name.slice(1);
            
            return isLast ? (
              <BreadcrumbItem key={name}>
                <BreadcrumbPage>{displayName}</BreadcrumbPage>
              </BreadcrumbItem>
            ) : (
              <React.Fragment key={name}>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to={routeTo} title={`Ir a ${displayName}`}>
                      {displayName}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
  */
};

export default BreadcrumbNavigation;
