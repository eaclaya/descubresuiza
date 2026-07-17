import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, CreditCard, Shield, Award } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const isV2 = location.pathname.startsWith('/v2') || location.pathname.startsWith('/v3');

  const getLinkPath = (path: string) => {
    if (isV2) {
      if (path.startsWith('/v2')) return path;
      return `/v2${path}`;
    }
    return path;
  };
  return (
    <footer className="relative bg-white pt-16 pb-8 border-t border-gray-200 shadow-[0_-4px_24px_0_rgba(220,38,38,0.04)]">
      {/* Gradiente decorativo superior */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-200 via-white to-red-200 opacity-70 pointer-events-none" />
      {/* Contenido principal */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-2xl font-extrabold mb-2 text-[#e30613] drop-shadow-sm">{t('footer.title')}</h3>
            <p className="text-base text-gray-700 mb-3">{t('footer.description')}</p>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600 gap-2 group">
                <Phone className="w-4 h-4 text-gray-400 group-hover:text-[#e30613] transition" />
                <span>+41782469559</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 gap-2 group">
                <Mail className="w-4 h-4 text-gray-400 group-hover:text-[#e30613] transition" />
                <a href="mailto:info@descubresuiza.com" className="hover:text-[#e30613] underline underline-offset-4 transition">
                  {t('footer.email', 'info@descubresuiza.com')}
                </a>
              </div>
              <div className="flex items-center text-sm text-gray-600 gap-2 group">
                <MapPin className="w-4 h-4 text-gray-400 group-hover:text-[#e30613] transition" />
                <span>{t('footer.address')}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 gap-2 group">
                <Clock className="w-4 h-4 text-gray-400 group-hover:text-[#e30613] transition" />
                <span>{t('footer.schedule')}</span>
              </div>
            </div>
          </div>
          {/* Columnas de enlaces mejoradas */}
          <div>
            <h4 className="text-sm font-semibold uppercase text-[#c10016] mb-4 tracking-wide">{t('footer.popularTours')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to={getLinkPath("/tours/zurich")} className="footer-link">
                  {t('footer.zurich')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/tours/alpes")} className="footer-link">
                  {t('footer.alps')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/tours/appenzell")} className="footer-link">
                  {t('footer.appenzell')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/tours/personalizado")} className="footer-link">
                  {t('footer.customTour')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/flota")} className="footer-link">
                  {t('footer.fleet')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase text-[#c10016] mb-4 tracking-wide">{t('footer.services')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to={getLinkPath("/servicios/traslados")} className="footer-link">
                  {t('footer.transfers')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/experiencias")} className="footer-link">
                  {t('footer.experiences')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/contacto")} className="footer-link">
                  {t('footer.contact')}
                </Link>
              </li>
              <li>
                <a
                  href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {t('footer.tripadvisorReviews')}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase text-[#c10016] mb-4 tracking-wide">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {/* <li><Link to="/sobre-nosotros" className="footer-link">{t("footer.aboutUs")}</Link></li> */} {/* Temporalmente oculto */}
              {/* <li><Link to="/nuestro-equipo" className="footer-link">{t("footer.team")}</Link></li> */} {/* Temporalmente oculto */}
              <li>
                <Link to={getLinkPath("/faq")} className="footer-link">
                  {t('footer.faq')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/testimonios")} className="footer-link">
                  {t('footer.testimonials')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/contacto")} className="footer-link">
                  {t('footer.contact')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/terminos-condiciones")} className="footer-link">
                  {t('footer.termsAndConditions')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/politica-privacidad")} className="footer-link">
                  {t('footer.privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link to={getLinkPath("/politica-cookies")} className="footer-link">
                  {t('footer.cookiePolicy')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        {/* Cards de confianza y garantías */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pb-10 border-b border-gray-200">
          <div className="footer-card">
            <CreditCard className="w-8 h-8 text-[#c10016] mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.securePayment')}</h5>
              <p className="text-xs text-gray-500">{t('footer.paymentMethods')}</p>
            </div>
          </div>
          <div className="footer-card">
            <Shield className="w-8 h-8 text-[#c10016] mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.protectedTrip')}</h5>
              <p className="text-xs text-gray-500">{t('footer.insurance')}</p>
            </div>
          </div>
          <div className="footer-card">
            <Award className="w-8 h-8 text-[#c10016] mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">{t('footer.awards')}</h5>
              <p className="text-xs text-gray-500">{t('footer.partner')}</p>
            </div>
          </div>
        </div>
        {/* Línea final y sociales */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center bg-[#fafafa] rounded-xl px-4 py-6 shadow-inner gap-8">
          <p className="text-sm text-gray-500 mb-2 md:mb-0">
            &copy; {currentYear} {t('footer.title')}. {t('footer.rights')}
          </p>
          <div className="flex space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/descubre_suiza/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="TripAdvisor"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
              </svg>
            </a>
          </div>
        </div>
        {/* Créditos de imagen */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">{t('footer.images')}</p>
        </div>
      </div>
      {/* Estilos inyectados para hover y cards */}
      <style>{`
        .footer-link {
          @apply text-sm text-gray-600 relative inline-block transition duration-200;
        }
        .footer-link:after {
          content: '';
          position: absolute;
          left: 0; bottom: -2px;
          width: 100%; height: 2px;
          background: #e30613;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.2s;
        }
        .footer-link:hover, .footer-link:focus {
          color: #e30613;
        }
        .footer-link:hover:after, .footer-link:focus:after {
          transform: scaleX(1);
        }
        .footer-card {
          @apply flex items-center bg-white rounded-xl px-6 py-4 shadow shadow-[#e30613]/10 border border-gray-100 transition-all duration-200 hover:shadow-md hover:shadow-[#e30613]/15;
        }
        .social-link {
          @apply text-gray-400 hover:text-[#e30613] transition-colors duration-200;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
