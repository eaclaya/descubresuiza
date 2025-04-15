
import React from "react";
import { Shield, Map, Users, CreditCard } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const FeaturesSection = () => {
  const { t } = useLanguage();
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('specs.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('specs.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="border-r border-gray-100 text-center p-6">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Map className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.availableDates')}</h3>
            <p className="text-gray-600">{t('specs.datesSubtitle')}</p>
          </div>
          
          <div className="border-r border-gray-100 text-center p-6">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.security')}</h3>
            <p className="text-gray-600">{t('specs.securitySubtitle')}</p>
          </div>
          
          <div className="border-r border-gray-100 text-center p-6">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.payment')}</h3>
            <p className="text-gray-600">{t('specs.paymentSubtitle')}</p>
          </div>
          
          <div className="text-center p-6">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.duration')}</h3>
            <p className="text-gray-600">{t('specs.durationSubtitle')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
