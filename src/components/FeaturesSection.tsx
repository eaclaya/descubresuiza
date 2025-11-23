
import { useState, useEffect, useRef } from "react";
import { ShieldCheck, Clock, Users, MountainSnow, CameraIcon, Compass } from "lucide-react";
import { motion } from "framer-motion";
import ImageCarousel from "./ImageCarousel";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslation } from "react-i18next";

const FeaturesSection = () => {
  const { t } = useTranslation();
  
  const features = [
    {
      icon: <MountainSnow className="w-10 h-10" />,
      title: t("features.landscapes.title"),
      description: t("features.landscapes.description"),
      details: t("features.landscapes.details"),
      link: "/experiencias/paisajes"
    },
    {
      icon: <CameraIcon className="w-10 h-10" />,
      title: t("features.lakes.title"),
      description: t("features.lakes.description"),
      details: t("features.lakes.details"),
      link: "/experiencias/lagos"
    },
    {
      icon: <Compass className="w-10 h-10" />,
      title: t("features.trains.title"),
      description: t("features.trains.description"),
      details: t("features.trains.details"),
      link: "/experiencias/trenes"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: t("features.gastronomy.title"),
      description: t("features.gastronomy.description"),
      details: t("features.gastronomy.details"),
      link: "/experiencias/gastronomia"
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: t("features.winter.title"),
      description: t("features.winter.description"),
      details: t("features.winter.details"),
      link: "/experiencias/invierno"
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: t("features.cities.title"),
      description: t("features.cities.description"),
      details: t("features.cities.details"),
      link: "/experiencias/ciudades"
    }
  ];
  
  const swissImages = [{
    url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/9b192601-d91c-4cb0-a223-1049e991dd50.png",
    alt: "Matterhorn mirrored in an alpine lake in Switzerland"
  }, {
    url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/8d56aa2f-d69f-4d8b-98d6-dabc5a1b38da.png",
    alt: "Swiss flag waving with the Swiss Alps in the background"
  }, {
    url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/c8e93392-4386-4e3b-90dd-5f921e699d0d.png",
    alt: "City of Zurich with Grossmünster church and river"
  }, {
    url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/0f347d2c-3948-4c40-9748-45af38e83013.png",
    alt: "Castle on the shores of a lake in the Swiss Alps"
  }, {
    url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b1ec4857-2d20-413c-a1ef-06f4d6c28851.png",
    alt: "Majestic waterfall in the Swiss Alps with traditional cabin"
  }, {
    url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/22d7f98f-6688-411b-b7ff-542ed253550d.png",
    alt: "Swiss village covered in snow in winter"
  }];
  
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true
  });
  
  const autoplayIntervalRef = useRef(null);
  
  useEffect(() => {
    if (emblaApi) {
      const autoplay = () => {
        if (emblaApi.canScrollNext()) {
          emblaApi.scrollNext();
        } else {
          emblaApi.scrollTo(0);
        }
      };
      autoplayIntervalRef.current = setInterval(autoplay, 5000);
      const onPointerDown = () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
        }
      };
      const onPointerUp = () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
        }
        autoplayIntervalRef.current = setInterval(autoplay, 5000);
      };
      emblaApi.on('pointerDown', onPointerDown);
      emblaApi.on('pointerUp', onPointerUp);
      return () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
          autoplayIntervalRef.current = null;
        }
        emblaApi.off('pointerDown', onPointerDown);
        emblaApi.off('pointerUp', onPointerUp);
      };
    }
  }, [emblaApi]);
  
  return <section id="features" className="bg-gray-50 py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            {t('features.title')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            {t('features.subtitle')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('features.description')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.slice(0, 4).map((feature, index) => <div key={index} className="feature-card bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto text-red-600">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center mb-4">{feature.description}</p>
              <p className="text-sm text-gray-500 text-center border-t border-gray-100 pt-4">{feature.details}</p>
            </div>)}
        </div>
        
        <div className="mt-16 text-center">
          <Link to="/experiencias">
            <Button className="bg-white text-red-600 border border-red-600 hover:bg-red-50 px-6 py-2">
              {t('navigation.experiences')}
            </Button>
          </Link>
        </div>
        
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t('features.commitment.title')}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">{t('features.commitment.title')}</h3>
              <p className="text-gray-600 mb-8">{t('features.commitment.description')}</p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">{t('features.commitment.localGuides')}</h4>
                    <p className="text-sm text-gray-500">{t('features.commitment.localGuidesDescription')}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">{t('features.commitment.smallGroups')}</h4>
                    <p className="text-sm text-gray-500">{t('features.commitment.smallGroupsDescription')}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">{t('features.commitment.modernVehicles')}</h4>
                    <p className="text-sm text-gray-500">{t('features.commitment.modernVehiclesDescription')}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">{t('features.commitment.support')}</h4>
                    <p className="text-sm text-gray-500">{t('features.commitment.supportDescription')}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <div ref={emblaRef} className="overflow-hidden w-full h-full">
                <div className="flex h-full">
                  {swissImages.map((image, index) => <div key={index} className="flex-[0_0_100%] min-w-0 relative h-full">
                      <img src={image.url} alt={image.alt} className="w-full h-full object-cover" />
                    </div>)}
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {swissImages.map((_, index) => <button key={index} onClick={() => emblaApi && emblaApi.scrollTo(index)} className="w-2 h-2 rounded-full bg-white/60 hover:bg-white transition-colors" aria-label={`View image ${index + 1}`} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};

export default FeaturesSection;
