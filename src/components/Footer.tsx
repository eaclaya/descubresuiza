
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  CreditCard, 
  Shield, 
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-red-600">Descubre Suiza</h3>
            <p className="text-sm text-gray-600 mb-6">
              Tours personalizados para descubrir la belleza y cultura de Suiza con guías expertos en español. Desde 2008 creando experiencias únicas en el corazón de Europa.
            </p>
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
                <span>Bahnhofstrasse 25, 8001 Zürich, Suiza</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 text-red-600 mr-3" />
                <span>Lun-Vie: 9:00-18:00 | Sáb: 10:00-14:00</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Destinos</h4>
            <ul className="space-y-2">
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Alpes Suizos</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Región de Jungfrau</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Lago de Ginebra</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Cantón del Tesino</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Engadina</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Región de Zermatt</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Ciudades principales</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Tours & Experiencias</h4>
            <ul className="space-y-2">
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Suiza Esencial</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Suiza Panorámica</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Gran Tour Suizo</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600">Trenes panorámicos</Link></li>
              <li><Link to="/experiencias" className="text-sm text-gray-600 hover:text-red-600">Experiencias en Suiza</Link></li>
              <li><Link to="/experiencias" className="text-sm text-gray-600 hover:text-red-600">Cultura y Tradiciones</Link></li>
              <li><Link to="/contacto" className="text-sm text-gray-600 hover:text-red-600">Tours personalizados</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/sobre-nosotros" className="text-sm text-gray-600 hover:text-red-600">Sobre nosotros</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-600 hover:text-red-600">FAQ</Link></li>
              <li><Link to="/experiencias" className="text-sm text-gray-600 hover:text-red-600">Experiencias en Suiza</Link></li>
              <li><Link to="/#testimonios" className="text-sm text-gray-600 hover:text-red-600">Testimonios</Link></li>
              <li><Link to="/contacto" className="text-sm text-gray-600 hover:text-red-600">Contacto</Link></li>
              <li><Link to="/terminos-condiciones" className="text-sm text-gray-600 hover:text-red-600">Términos y condiciones</Link></li>
              <li><Link to="/politica-privacidad" className="text-sm text-gray-600 hover:text-red-600">Política de privacidad</Link></li>
              <li><Link to="/politica-cookies" className="text-sm text-gray-600 hover:text-red-600">Política de cookies</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-gray-200">
          <div className="flex items-center justify-center md:justify-start">
            <CreditCard className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">Pago seguro</h5>
              <p className="text-xs text-gray-500">Visa, Mastercard, PayPal</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <Shield className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">Viaje protegido</h5>
              <p className="text-xs text-gray-500">Seguro incluido en todos los tours</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center md:justify-end">
            <Award className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">Reconocimientos</h5>
              <p className="text-xs text-gray-500">Swiss Tourism Gold Partner</p>
            </div>
          </div>
        </div>
        
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {currentYear} Descubre Suiza. Todos los derechos reservados. IATA: 12345678
          </p>
          <div className="flex space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/descubre_suiza/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Las imágenes utilizadas son propiedad de Suiza Turismo y socios oficiales. Precios sujetos a disponibilidad.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
