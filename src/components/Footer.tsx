
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-red-600">Descubre Suiza</h3>
            <p className="text-sm text-gray-600 mb-6">Tours personalizados para descubrir la belleza y cultura de Suiza con guías expertos en español.</p>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 text-red-600 mr-3" />
                <span>+41 783091813</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 text-red-600 mr-3" />
                <a href="mailto:info@descubresuiza.com" className="hover:text-red-600">info@descubresuiza.com</a>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-red-600 mr-3" />
                <span>Wilenstrasse 36, 9532 Rickenbach (Thurgau), Suiza</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 text-red-600 mr-3" />
                <span>Lun-Vie: 9:00-18:00 | Sáb: 10:00-14:00</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Tours</h4>
            <ul className="space-y-2">
              <li><Link to="/tours/zurich" className="text-sm text-gray-600 hover:text-red-600">Tour por Zúrich</Link></li>
              <li><Link to="/tours/alpes" className="text-sm text-gray-600 hover:text-red-600">Alpes Suizos</Link></li>
              <li><Link to="/tours/appenzell" className="text-sm text-gray-600 hover:text-red-600">Appenzell</Link></li>
              <li><Link to="/tours/pack" className="text-sm text-gray-600 hover:text-red-600">Pack Suizo</Link></li>
              <li><Link to="/tours/personalizado" className="text-sm text-gray-600 hover:text-red-600">Tour Personalizado</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Enlaces</h4>
            <ul className="space-y-2">
              <li><Link to="/sobre-nosotros" className="text-sm text-gray-600 hover:text-red-600">Sobre nosotros</Link></li>
              <li><Link to="/servicios" className="text-sm text-gray-600 hover:text-red-600">Servicios</Link></li>
              <li><Link to="/contacto" className="text-sm text-gray-600 hover:text-red-600">Contacto</Link></li>
              <li><Link to="/politica-privacidad" className="text-sm text-gray-600 hover:text-red-600">Política de privacidad</Link></li>
              <li><Link to="/terminos-condiciones" className="text-sm text-gray-600 hover:text-red-600">Términos y condiciones</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {currentYear} Descubre Suiza. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/descubre_suiza/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
