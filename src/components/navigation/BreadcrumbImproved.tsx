
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

const BreadcrumbImproved = () => {
  const location = useLocation();
  const { t } = useTranslation();

  const pathMap: Record<string, string> = {
    '/': t('nav.home'),
    '/tours': t('nav.tours'),
    '/servicios': t('nav.services'),
    '/contacto': t('nav.contact'),
    '/sobre-nosotros': t('nav.about'),
    '/dashboard': 'Dashboard',
    '/login': 'Iniciar Sesión',
    '/admin': 'Administración'
  };

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = location.pathname.split('/').filter(segment => segment);
    const breadcrumbs: BreadcrumbItem[] = [
      { label: t('nav.home'), href: '/' }
    ];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;
      
      // Get label from pathMap or format segment
      const label = pathMap[currentPath] || 
                   segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
      
      breadcrumbs.push({
        label,
        href: isLast ? undefined : currentPath
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <nav className="flex items-center space-x-1 text-sm text-gray-600 py-3 px-4 bg-gray-50 border-b" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-1">
        {breadcrumbs.map((breadcrumb, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-gray-400 mx-2" />
            )}
            
            {breadcrumb.href ? (
              <Link
                to={breadcrumb.href}
                className="flex items-center hover:text-red-600 transition-colors"
              >
                {index === 0 && <Home className="h-4 w-4 mr-1" />}
                <span className="hover:underline">{breadcrumb.label}</span>
              </Link>
            ) : (
              <span className="font-medium text-gray-900 flex items-center">
                {index === 0 && <Home className="h-4 w-4 mr-1" />}
                {breadcrumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default BreadcrumbImproved;
