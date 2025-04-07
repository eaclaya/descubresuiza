
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="inline-block mb-4">
              <img 
                src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                alt="Descubre Suiza Logo" 
                className="h-12 w-auto" 
              />
            </Link>
            <p className="text-gray-400 mb-6">
              Tu guía local para descubrir lo mejor de Suiza con más de 15 años de experiencia ofreciendo tours personalizados.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <Youtube className="w-5 h-5" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Tours populares</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/tours/zurich" className="text-gray-400 hover:text-white">Tour por Zúrich</Link>
              </li>
              <li>
                <Link to="/tours/alpes-suizos" className="text-gray-400 hover:text-white">Alpes Suizos</Link>
              </li>
              <li>
                <Link to="/tours/appenzell" className="text-gray-400 hover:text-white">Tour Appenzell</Link>
              </li>
              <li>
                <Link to="/tours/pack" className="text-gray-400 hover:text-white">Pack Promocional</Link>
              </li>
              <li>
                <Link to="/tours/privados" className="text-gray-400 hover:text-white">Tours Privados</Link>
              </li>
              <li>
                <Link to="/tours/grupos" className="text-gray-400 hover:text-white">Tours en Grupo</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Enlaces útiles</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre-nosotros" className="text-gray-400 hover:text-white">Sobre Nosotros</Link>
              </li>
              <li>
                <Link to="/servicios" className="text-gray-400 hover:text-white">Servicios</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white">Blog</Link>
              </li>
              <li>
                <Link to="/contacto" className="text-gray-400 hover:text-white">Contacto</Link>
              </li>
              <li>
                <Link to="/politica-privacidad" className="text-gray-400 hover:text-white">Política de Privacidad</Link>
              </li>
              <li>
                <Link to="/terminos-condiciones" className="text-gray-400 hover:text-white">Términos y Condiciones</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-400">Bahnhofstrasse 10, 8001 Zúrich, Suiza</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                <a href="tel:+41123456789" className="text-gray-400 hover:text-white">+41 123 456 789</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                <a href="mailto:info@descubresuiza.com" className="text-gray-400 hover:text-white">info@descubresuiza.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 py-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {currentYear} Descubre Suiza. Todos los derechos reservados.</p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6">
              <li>
                <Link to="/politica-privacidad" className="hover:text-white">Privacidad</Link>
              </li>
              <li>
                <Link to="/terminos-condiciones" className="hover:text-white">Términos</Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-white">Cookies</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
