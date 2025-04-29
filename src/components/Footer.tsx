
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Mail, PhoneCall } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { CONTACT_EMAIL, PHONE_NUMBER } from "@/utils/constants";

const Footer = () => {
  const { t, currentLanguage } = useTranslation();
  
  // Generate paths based on current language
  const getPath = (esPath: string, enPath: string) => {
    return currentLanguage === 'es' ? esPath : enPath;
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to={currentLanguage === 'es' ? "/" : "/en"}>
              <img 
                src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
                alt={currentLanguage === 'es' ? "Descubre Suiza" : "Discover Switzerland"}
                className="h-12 mb-4"
              />
            </Link>
            <p className="text-sm mb-4">
              {currentLanguage === 'es' 
                ? "Tours privados y experiencias únicas en Suiza con guías locales expertos desde 2019." 
                : "Private tours and unique experiences in Switzerland with expert local guides since 2019."}
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com/descubresuiza" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-red-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com/descubresuiza" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-red-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com/descubresuiza" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-red-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://youtube.com/c/descubresuiza" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-red-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">{t.common.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link to={getPath("/tours/zurich", "/en/tours/zurich")} className="hover:text-red-500 transition-colors">
                  {currentLanguage === 'es' ? 'Tour de Zúrich' : 'Zurich Tour'}
                </Link>
              </li>
              <li>
                <Link to={getPath("/tours/alpes", "/en/tours/swiss-alps")} className="hover:text-red-500 transition-colors">
                  {currentLanguage === 'es' ? 'Tour Alpes Suizos' : 'Swiss Alps Tour'}
                </Link>
              </li>
              <li>
                <Link to={getPath("/tours/appenzell", "/en/tours/appenzell")} className="hover:text-red-500 transition-colors">
                  {currentLanguage === 'es' ? 'Tour de Appenzell' : 'Appenzell Tour'}
                </Link>
              </li>
              <li>
                <Link to={getPath("/tours/personalizado", "/en/tours/custom")} className="hover:text-red-500 transition-colors">
                  {currentLanguage === 'es' ? 'Tour Personalizado' : 'Custom Tour'}
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">{t.common.footer.legalInformation}</h3>
            <ul className="space-y-2">
              <li>
                <Link to={getPath("/politica-privacidad", "/en/privacy-policy")} className="hover:text-red-500 transition-colors">
                  {t.common.footer.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link to={getPath("/terminos-condiciones", "/en/terms-conditions")} className="hover:text-red-500 transition-colors">
                  {t.common.footer.termsAndConditions}
                </Link>
              </li>
              <li>
                <Link to={getPath("/politica-cookies", "/en/cookies-policy")} className="hover:text-red-500 transition-colors">
                  {t.common.footer.cookiesPolicy}
                </Link>
              </li>
              <li>
                <Link to={getPath("/faq", "/en/faq")} className="hover:text-red-500 transition-colors">
                  {currentLanguage === 'es' ? 'Preguntas Frecuentes' : 'FAQ'}
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">{t.common.footer.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 text-red-500 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-red-500 transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start">
                <PhoneCall className="h-5 w-5 mr-2 text-red-500 flex-shrink-0 mt-0.5" />
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-red-500 transition-colors">
                  {PHONE_NUMBER}
                </a>
              </li>
              <li className="pt-2">
                <Link 
                  to={getPath("/contacto", "/en/contact")} 
                  className="inline-block px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                >
                  {t.common.buttons.contactUs}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} {currentLanguage === 'es' ? 'Descubre Suiza' : 'Discover Switzerland'}. {t.common.footer.allRightsReserved}.
          </p>
          <div className="mt-4 md:mt-0">
            <img 
              src="/lovable-uploads/c295bfe1-ccc7-45a1-bc52-2125ebc80a28.png" 
              alt="Switzerland Tourism Partner" 
              className="h-12"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
