
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, CreditCard, Shield, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/contexts/TranslationContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t, currentLanguage } = useTranslation();
  
  const prefix = currentLanguage === 'es' ? '' : `/${currentLanguage}`;
  
  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-red-600">Descubre Suiza</h3>
            <p className="text-sm text-gray-600 mb-6">
              {t('footer.about')}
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
                <span>Wilenstrasse 36, 9532 Rickenbach (Thurgau), Switzerland</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 text-red-600 mr-3" />
                <span>Mon-Fri: 9:00-18:00 | Sat: 10:00-14:00</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">{t('footer.popular_tours')}</h4>
            <ul className="space-y-2">
              <li><Link to={`${prefix}/tours/zurich`} className="text-sm text-gray-600 hover:text-red-600">Zürich</Link></li>
              <li><Link to={`${prefix}/tours/alpes`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Alpes Suizos' : 'Swiss Alps'}
              </Link></li>
              <li><Link to={`${prefix}/tours/appenzell`} className="text-sm text-gray-600 hover:text-red-600">Appenzell</Link></li>
              <li><Link to={`${prefix}/tours/pack`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Pack Suizo' : 'Swiss Pack'}
              </Link></li>
              <li><Link to={`${prefix}/tours/personalizado`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Tour Personalizado' : 'Custom Tour'}
              </Link></li>
              <li><Link to={`${prefix}/flota`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Nuestra Flota' : 'Our Fleet'}
              </Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2">
              <li><Link to={`${prefix}/servicios/traslados`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Traslados' : 'Transfers'}
              </Link></li>
              <li><Link to={`${prefix}/servicios/fotografias`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Fotografías' : 'Photography'}
              </Link></li>
              <li><Link to={`${prefix}/servicios/consultoria`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Consultoría' : 'Consulting'}
              </Link></li>
              <li><Link to={`${prefix}/servicios/guias`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Guías' : 'Guides'}
              </Link></li>
              <li><Link to={`${prefix}/experiencias`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Experiencias' : 'Experiences'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'contacto' : 'contact'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Contacto' : 'Contact'}
              </Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">{t('footer.quick_links')}</h4>
            <ul className="space-y-2">
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'sobre-nosotros' : 'about-us'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Sobre nosotros' : 'About us'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'nuestro-equipo' : 'our-team'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Nuestro equipo' : 'Our team'}
              </Link></li>
              <li><Link to={`${prefix}/faq`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Preguntas frecuentes' : 'FAQ'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'testimonios' : 'testimonials'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Testimonios' : 'Testimonials'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'contacto' : 'contact'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Contacto' : 'Contact'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'terminos-condiciones' : 'terms-conditions'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Términos y condiciones' : 'Terms and conditions'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'politica-privacidad' : 'privacy-policy'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Política de privacidad' : 'Privacy policy'}
              </Link></li>
              <li><Link to={`${prefix}/${currentLanguage === 'es' ? 'politica-cookies' : 'cookies-policy'}`} className="text-sm text-gray-600 hover:text-red-600">
                {currentLanguage === 'es' ? 'Política de cookies' : 'Cookies policy'}
              </Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-gray-200">
          <div className="flex items-center justify-center md:justify-start">
            <CreditCard className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.payment_secure')}</h5>
              <p className="text-xs text-gray-500">{t('footer.payment_methods')}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <Shield className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.protected_travel')}</h5>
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
            &copy; {currentYear} Descubre Suiza. {t('footer.rights_reserved')}. IATA: 12345678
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
            {currentLanguage === 'es' 
              ? 'Las imágenes utilizadas son propiedad de Suiza Turismo y socios oficiales. Precios sujetos a disponibilidad.'
              : 'Images used are property of Switzerland Tourism and official partners. Prices subject to availability.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
