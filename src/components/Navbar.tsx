
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, MapPin, Clock, Search, Globe } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <div className="bg-red-600 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+41 123 456 789</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <span>info@descubresuiza.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>Zürich, Suiza</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>Lun-Vie: 9:00-18:00</span>
              </div>
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                <select className="bg-transparent text-white text-sm border-none outline-none">
                  <option value="es" className="text-gray-800">Español</option>
                  <option value="en" className="text-gray-800">English</option>
                  <option value="de" className="text-gray-800">Deutsch</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <header className="fixed top-0 md:top-9 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="#" className="text-xl font-bold text-red-600">
                Descubre Suiza
              </a>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-sm font-medium text-gray-700 hover:text-red-600">
                Experiencias
              </a>
              <a href="#specs" className="text-sm font-medium text-gray-700 hover:text-red-600">
                Destinos
              </a>
              <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-red-600">
                Tours
              </a>
              <a href="#reviews" className="text-sm font-medium text-gray-700 hover:text-red-600">
                Testimonios
              </a>
              <div className="relative group">
                <a href="#" className="text-sm font-medium text-gray-700 hover:text-red-600 flex items-center">
                  Más <span className="ml-1">▼</span>
                </a>
                <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block">
                  <div className="py-1">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Blog</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sobre nosotros</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Preguntas frecuentes</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Contacto</a>
                  </div>
                </div>
              </div>
            </nav>
            
            <div className="hidden md:flex items-center space-x-4">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-gray-500 hover:text-red-600">
                <Search className="h-5 w-5" />
              </button>
              <Button className="bg-red-600 text-white hover:bg-red-700">
                Reservar ahora
              </Button>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-gray-500 hover:text-red-600 mr-4">
                <Search className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <span className="sr-only">Abrir menu</span>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-gray-100 py-3 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Buscar destinos, tours, actividades..."
                  className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        )}
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-b">
              <a href="#features" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Experiencias
              </a>
              <a href="#specs" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Destinos
              </a>
              <a href="#pricing" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Tours
              </a>
              <a href="#reviews" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Testimonios
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Blog
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Sobre nosotros
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
                Contacto
              </a>
              <div className="pt-4 pb-2 border-t border-gray-200">
                <div className="flex items-center px-3">
                  <Phone className="w-4 h-4 text-gray-500 mr-2" />
                  <a href="tel:+41123456789" className="text-sm text-gray-600">+41 123 456 789</a>
                </div>
                <div className="flex items-center px-3 mt-2">
                  <Mail className="w-4 h-4 text-gray-500 mr-2" />
                  <a href="mailto:info@descubresuiza.com" className="text-sm text-gray-600">info@descubresuiza.com</a>
                </div>
              </div>
              <div className="pt-2">
                <Button className="w-full bg-red-600 text-white hover:bg-red-700">
                  Reservar ahora
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
