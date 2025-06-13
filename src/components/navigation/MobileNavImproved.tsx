
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, MapPin, Calendar, Phone, User, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/AuthContext';
import { useTranslation } from 'react-i18next';

const MobileNavImproved = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const { t } = useTranslation();
  const location = useLocation();

  const navigationItems = [
    { href: '/', label: t('nav.home'), icon: Home },
    { href: '/tours', label: t('nav.tours'), icon: MapPin },
    { href: '/servicios', label: t('nav.services'), icon: Calendar },
    { href: '/contacto', label: t('nav.contact'), icon: Phone },
  ];

  const isActiveRoute = (href: string) => {
    return location.pathname === href || 
           (href !== '/' && location.pathname.startsWith(href));
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleMenu}
        className="md:hidden relative z-50"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={toggleMenu}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 w-80 h-full bg-white shadow-2xl z-50 md:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <h2 className="text-lg font-semibold">Menú</h2>
                  <Button variant="ghost" size="sm" onClick={toggleMenu}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                {/* User Section */}
                {user && (
                  <div className="p-6 border-b bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {user.user_metadata?.name || 'Usuario'}
                        </p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={toggleMenu}
                      className="mt-4 block w-full text-center bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Mi Dashboard
                    </Link>
                  </div>
                )}

                {/* Navigation Items */}
                <nav className="flex-1 p-6">
                  <ul className="space-y-2">
                    {navigationItems.map((item) => {
                      const Icon = item.icon;
                      const active = isActiveRoute(item.href);
                      
                      return (
                        <li key={item.href}>
                          <Link
                            to={item.href}
                            onClick={toggleMenu}
                            className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                              active
                                ? 'bg-red-50 text-red-600 border border-red-200'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <Icon className={`h-5 w-5 ${active ? 'text-red-600' : 'text-gray-500'}`} />
                              <span className="font-medium">{item.label}</span>
                            </div>
                            <ChevronRight className={`h-4 w-4 ${active ? 'text-red-600' : 'text-gray-400'}`} />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Footer Actions */}
                <div className="p-6 border-t">
                  {!user ? (
                    <div className="space-y-3">
                      <Link
                        to="/login"
                        onClick={toggleMenu}
                        className="block w-full text-center bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Iniciar Sesión
                      </Link>
                      <Link
                        to="/login"
                        onClick={toggleMenu}
                        className="block w-full text-center border border-red-600 text-red-600 py-3 px-4 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Registrarse
                      </Link>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        // Handle logout
                        toggleMenu();
                      }}
                    >
                      Cerrar Sesión
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNavImproved;
