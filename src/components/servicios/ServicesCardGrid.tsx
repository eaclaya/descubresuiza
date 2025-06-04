
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, Mountain, Globe, MapPin, Camera, Car, HeartHandshake } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

interface ServiceFeature {
  feature: string;
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  highlight?: boolean;
  linkTo: string;
  linkText: string;
}

const ServiceFeatureItem: React.FC<ServiceFeature> = ({ feature }) => {
  return (
    <li className="flex items-start">
      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
      <span className="text-gray-700">{feature}</span>
    </li>
  );
};

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features, highlight, linkTo, linkText }) => {
  const { t } = useTranslation();
  
  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border ${highlight ? "border-red-600" : "border-gray-100"} feature-card relative`}>
      {highlight && (
        <Badge className="absolute top-3 right-3 bg-red-600 text-white font-medium">
          <span className="text-white">★</span> {t('services.cards.mostRequested')}
        </Badge>
      )}
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mr-4 text-red-600">
          {icon}
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-gray-600 mb-6">{description}</p>
      <ul className="space-y-2 mb-6">
        {features.map((feature, i) => (
          <ServiceFeatureItem key={i} feature={feature} />
        ))}
      </ul>
      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
        <Link to={linkTo} className="w-full">{linkText}</Link>
      </Button>
    </div>
  );
};

const ServicesCardGrid: React.FC = () => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  
  // Define base paths with language prefix
  const langPrefix = currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`;
  
  const services = [
    {
      icon: <MapPin className="h-10 w-10" />,
      title: t('services.cards.alpes.title'),
      description: t('services.cards.alpes.description'),
      features: [
        t('services.cards.alpes.feature1'),
        t('services.cards.alpes.feature2'),
        t('services.cards.alpes.feature3'),
        t('services.cards.alpes.feature4')
      ],
      highlight: true,
      linkTo: `${langPrefix}/tours/alpes`,
      linkText: t('services.cards.alpes.linkText')
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: t('services.cards.appenzell.title'),
      description: t('services.cards.appenzell.description'),
      features: [
        t('services.cards.appenzell.feature1'),
        t('services.cards.appenzell.feature2'),
        t('services.cards.appenzell.feature3'),
        t('services.cards.appenzell.feature4')
      ],
      linkTo: `${langPrefix}/tours/appenzell`,
      linkText: t('services.cards.appenzell.linkText')
    },
    {
      icon: <Camera className="h-10 w-10" />,
      title: t('services.cards.photography.title'),
      description: t('services.cards.photography.description'),
      features: [
        t('services.cards.photography.feature1'),
        t('services.cards.photography.feature2'),
        t('services.cards.photography.feature3'),
        t('services.cards.photography.feature4')
      ],
      linkTo: `${langPrefix}/servicios/fotografias`,
      linkText: t('services.cards.photography.linkText')
    },
    {
      icon: <Car className="h-10 w-10" />,
      title: t('services.cards.transfers.title'),
      description: t('services.cards.transfers.description'),
      features: [
        t('services.cards.transfers.feature1'),
        t('services.cards.transfers.feature2'),
        t('services.cards.transfers.feature3'),
        t('services.cards.transfers.feature4')
      ],
      linkTo: `${langPrefix}/servicios/traslados`,
      linkText: t('services.cards.transfers.linkText')
    },
    {
      icon: <HeartHandshake className="h-10 w-10" />,
      title: t('services.cards.custom.title'),
      description: t('services.cards.custom.description'),
      features: [
        t('services.cards.custom.feature1'),
        t('services.cards.custom.feature2'),
        t('services.cards.custom.feature3'),
        t('services.cards.custom.feature4')
      ],
      linkTo: `${langPrefix}/tours/personalizado`,
      linkText: t('services.cards.custom.linkText')
    },
    {
      icon: <Mountain className="h-10 w-10" />,
      title: t('services.cards.mountain.title'),
      description: t('services.cards.mountain.description'),
      features: [
        t('services.cards.mountain.feature1'),
        t('services.cards.mountain.feature2'),
        t('services.cards.mountain.feature3'),
        t('services.cards.mountain.feature4')
      ],
      linkTo: `${langPrefix}/experiencias`,
      linkText: t('services.cards.mountain.linkText')
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          icon={service.icon}
          title={service.title}
          description={service.description}
          features={service.features}
          highlight={service.highlight}
          linkTo={service.linkTo}
          linkText={service.linkText}
        />
      ))}
    </div>
  );
};

export default ServicesCardGrid;
