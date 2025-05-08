
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, CreditCard, Users, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

const ServicesCTA: React.FC = () => {
  const { t } = useTranslation();
  
  return <div className="text-center max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">{t('services.cta.title')}</h2>
      <p className="mb-6 text-lg">
        {t('services.cta.description')}
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Calendar className="h-6 w-6" />
          </div>
          <h3 className="font-medium">{t('services.cta.availability')}</h3>
          <p className="text-sm opacity-90">{t('services.cta.availabilityDescription')}</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="font-medium">{t('services.cta.smallGroups')}</h3>
          <p className="text-sm opacity-90">{t('services.cta.smallGroupsDescription')}</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Clock className="h-6 w-6" />
          </div>
          <h3 className="font-medium">{t('services.cta.flexibleDuration')}</h3>
          <p className="text-sm opacity-90">{t('services.cta.flexibleDurationDescription')}</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <CreditCard className="h-6 w-6" />
          </div>
          <h3 className="font-medium">{t('services.cta.securePayment')}</h3>
          <p className="text-sm opacity-90">{t('services.cta.securePaymentDescription')}</p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
        <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
          <Link to="/contacto" className="w-full">{t('services.cta.contact')}</Link>
        </Button>
        <Button variant="outline" className="border-white text-lg py-6 bg-slate-50 text-zinc-950">
          <Link to="/tours" className="w-full">{t('services.cta.viewTours')}</Link>
        </Button>
      </div>
      
      <p className="mt-4 text-sm opacity-80">
        {t('services.cta.taxIncluded')}
      </p>
    </div>;
};

export default ServicesCTA;
