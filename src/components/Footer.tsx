
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, CreditCard, Shield, Award } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  
  // Determina si estamos en la versión en inglés del sitio
  const isEnglish = location.pathname.startsWith('/en');
  
  // Prefijo para las rutas según el idioma
  const prefix = isEnglish ? '/en' : '';
  
  return <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-red-600">
              {isEnglish ? "Discover Switzerland" : "Descubre Suiza"}
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              {isEnglish 
                ? "Personalized tours to discover the beauty and culture of Switzerland with expert guides in English. Creating unique experiences in the heart of Europe since 2019."
                : "Tours personalizados para descubrir la belleza y cultura de Suiza con guías expertos en español. Desde 2019 creando experiencias únicas en el corazón de Europa."
              }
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
                <span>Wilenstrasse 36, 9532 Rickenbach (Thurgau), Suiza</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 text-red-600 mr-3" />
                <span>{isEnglish ? "Mon-Fri: 9:00-18:00 | Sat: 10:00-14:00" : "Lun-Vie: 9:00-18:00 | Sáb: 10:00-14:00"}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">
              {isEnglish ? "Popular Tours" : "Tours Populares"}
            </h4>
            <ul className="space-y-2">
              <li><Link to={`${prefix}/tours/zurich`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Zurich Tour" : "Tour por Zúrich"}</Link></li>
              <li><Link to={`${prefix}/tours/alpes`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Swiss Alps" : "Alpes Suizos"}</Link></li>
              <li><Link to={`${prefix}/tours/appenzell`} className="text-sm text-gray-600 hover:text-red-600">Appenzell</Link></li>
              <li><Link to={`${prefix}/tours/pack`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Swiss Pack" : "Pack Suizo"}</Link></li>
              <li><Link to={`${prefix}/tours/personalizado`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Custom Tour" : "Tour Personalizado"}</Link></li>
              <li><Link to={`${prefix}/flota`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Our Fleet" : "Nuestra Flota"}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">
              {isEnglish ? "Services" : "Servicios"}
            </h4>
            <ul className="space-y-2">
              <li><Link to={`${prefix}/servicios/traslados`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Transfers" : "Traslados"}</Link></li>
              <li><Link to={`${prefix}/servicios/fotografias`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Photography" : "Fotografías"}</Link></li>
              <li><Link to={`${prefix}/servicios/guias`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Guides" : "Guías"}</Link></li>
              <li><Link to={`${prefix}/experiencias`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Experiences" : "Experiencias"}</Link></li>
              <li><Link to={`${prefix}/contacto`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Contact" : "Contacto"}</Link></li>
              <li><a 
                href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "TripAdvisor Reviews" : "Reseñas en TripAdvisor"}</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">
              {isEnglish ? "Quick Links" : "Enlaces rápidos"}
            </h4>
            <ul className="space-y-2">
              <li><Link to={`${prefix}/sobre-nosotros`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "About Us" : "Sobre nosotros"}</Link></li>
              <li><Link to={`${prefix}/nuestro-equipo`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Our Team" : "Nuestro equipo"}</Link></li>
              <li><Link to={`${prefix}/faq`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "FAQ" : "Preguntas frecuentes"}</Link></li>
              <li><Link to={`${prefix}/testimonios`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Testimonials" : "Testimonios"}</Link></li>
              <li><Link to={`${prefix}/contacto`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Contact" : "Contacto"}</Link></li>
              <li><Link to={`${prefix}/terminos-condiciones`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Terms & Conditions" : "Términos y condiciones"}</Link></li>
              <li><Link to={`${prefix}/politica-privacidad`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Privacy Policy" : "Política de privacidad"}</Link></li>
              <li><Link to={`${prefix}/politica-cookies`} className="text-sm text-gray-600 hover:text-red-600">{isEnglish ? "Cookie Policy" : "Política de cookies"}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-gray-200">
          <div className="flex items-center justify-center md:justify-start">
            <CreditCard className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{isEnglish ? "Secure Payment" : "Pago seguro"}</h5>
              <p className="text-xs text-gray-500">Visa, Mastercard, PayPal</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <Shield className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{isEnglish ? "Protected Travel" : "Viaje protegido"}</h5>
              <p className="text-xs text-gray-500">{isEnglish ? "Insurance included in all tours" : "Seguro incluido en todos los tours"}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center md:justify-end">
            <Award className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{isEnglish ? "Awards" : "Reconocimientos"}</h5>
              <p className="text-xs text-gray-500">Swiss Tourism Gold Partner</p>
            </div>
          </div>
        </div>
        
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {currentYear} {isEnglish ? "Discover Switzerland" : "Descubre Suiza"}. {isEnglish ? "All rights reserved" : "Todos los derechos reservados"}. IATA: 12345678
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
            <a href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-600" aria-label="TripAdvisor">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
              </svg>
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            {isEnglish 
              ? "The images used are property of Switzerland Tourism and official partners. Prices subject to availability."
              : "Las imágenes utilizadas son propiedad de Suiza Turismo y socios oficiales. Precios sujetos a disponibilidad."
            }
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;
