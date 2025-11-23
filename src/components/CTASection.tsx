
import { Button } from "@/components/ui/button";
import { Calendar, Shield, CreditCard, CheckCircle, Wand } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

const CTASection = () => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  
  // Prepare contact path with current language prefix
  const contactPath = currentLanguage.code === 'es' ? '/contacto' : `/en/contacto`;
  
  return <section className="relative overflow-hidden bg-gradient-to-r from-red-700 to-red-900 py-24" id="custom-tour">
      <div className="absolute inset-0 bg-[url('https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/64e16030-2365-4aeb-8935-0a58572a68db.jpg')] bg-cover bg-center opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">{t('ctaSection.mainTitle')}</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">{t('ctaSection.title')}</h2>
            <p className="text-xl mb-8 leading-relaxed">
              {t('ctaSection.description')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start">
                <Calendar className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">{t('ctaSection.features.dates.title')}</h3>
                  <p className="text-gray-100">{t('ctaSection.features.dates.description', { currentYear, nextYear })}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">{t('ctaSection.features.safety.title')}</h3>
                  <p className="text-gray-100">{t('ctaSection.features.safety.description')}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">{t('ctaSection.features.service.title')}</h3>
                  <p className="text-gray-100">{t('ctaSection.features.service.description')}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Wand className="h-6 w-6 text-red-600" />
              <h3 className="text-2xl font-bold text-gray-900">{t('ctaSection.form.title')}</h3>
            </div>
            <p className="text-gray-600 mb-6">
              {t('ctaSection.form.description')}
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">{t('ctaSection.form.benefits.itinerary')}</p>
              </div>
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">{t('ctaSection.form.benefits.guide')}</p>
              </div>
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">{t('ctaSection.form.benefits.duration')}</p>
              </div>
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">{t('ctaSection.form.benefits.accommodation')}</p>
              </div>
            </div>
            
            <Button asChild className="w-full bg-red-600 hover:bg-red-700 text-lg py-6">
              <Link to={contactPath}>{t('ctaSection.form.button')}</Link>
            </Button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              {t('ctaSection.form.response')}
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default CTASection;
