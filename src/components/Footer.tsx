import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, CreditCard, Shield, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-red-600">Descubre Suiza</h3>
            <p className="text-sm text-gray-600 mb-6">
              Tours personalizados para descubrir la belleza y cultura de Suiza con guías expertos en español. Desde 2019 creando experiencias únicas en el corazón de Europa.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="w-4 h-4 text-red-600 mr-3" />
                <span>+41766242662</span>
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
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Tours Populares</h4>
            <ul className="space-y-2">
              <li><Link to="/tours/zurich" className="text-sm text-gray-600 hover:text-red-600">Tour por Zúrich</Link></li>
              <li><Link to="/tours/alpes" className="text-sm text-gray-600 hover:text-red-600">Alpes Suizos</Link></li>
              <li><Link to="/tours/appenzell" className="text-sm text-gray-600 hover:text-red-600">Appenzell</Link></li>
              <li><Link to="/tours/pack" className="text-sm text-gray-600 hover:text-red-600">Pack Suizo</Link></li>
              <li><Link to="/tours/personalizado" className="text-sm text-gray-600 hover:text-red-600">Tour Personalizado</Link></li>
              <li><Link to="/flota" className="text-sm text-gray-600 hover:text-red-600">Nuestra Flota</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Servicios</h4>
            <ul className="space-y-2">
              <li><Link to="/servicios/traslados" className="text-sm text-gray-600 hover:text-red-600">Traslados</Link></li>
              <li><Link to="/servicios/fotografias" className="text-sm text-gray-600 hover:text-red-600">Fotografías</Link></li>
              <li><Link to="/servicios/guias" className="text-sm text-gray-600 hover:text-red-600">Guías</Link></li>
              <li><Link to="/experiencias" className="text-sm text-gray-600 hover:text-red-600">Experiencias</Link></li>
              <li><Link to="/contacto" className="text-sm text-gray-600 hover:text-red-600">Contacto</Link></li>
              <li>
                <a
                  href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-red-600"
                >
                  Reseñas en TripAdvisor
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/sobre-nosotros" className="text-sm text-gray-600 hover:text-red-600">Sobre nosotros</Link></li>
              <li><Link to="/nuestro-equipo" className="text-sm text-gray-600 hover:text-red-600">Nuestro equipo</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-600 hover:text-red-600">Preguntas frecuentes</Link></li>
              <li><Link to="/testimonios" className="text-sm text-gray-600 hover:text-red-600">Testimonios</Link></li>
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
              <h5 className="font-medium text-gray-700">{t('footer.securePayment')}</h5>
              <p className="text-xs text-gray-500">{t('footer.paymentMethods')}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <Shield className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.protectedTrip')}</h5>
              <p className="text-xs text-gray-500">{t('footer.insurance')}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center md:justify-end">
            <Award className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.awards')}</h5>
              <p className="text-xs text-gray-500">{t('footer.partner')}</p>
            </div>
          </div>
        </div>
        
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {currentYear} Discover Switzerland. {t('footer.rights')}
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
            {t('footer.images')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
