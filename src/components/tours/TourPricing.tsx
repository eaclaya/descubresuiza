
import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

interface TourPlanOption {
  regular: number;
  discount: number;
  features?: string[];
  description?: string;
}

export interface TourPricingProps {
  tourPlans: {
    group?: TourPlanOption;
    private?: TourPlanOption;
    photoSession?: TourPlanOption;
  };
  tourSlug: string;
  tourTitle: string;
  tourImage?: string;
}

const TourPricing: React.FC<TourPricingProps> = ({ tourPlans, tourSlug, tourTitle, tourImage }) => {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(
    tourPlans.group ? "group" : tourPlans.private ? "private" : "photoSession"
  );

  const getPlanName = (planType: string): string => {
    switch (planType) {
      case "group":
        return t('tours.pricing.groupTour');
      case "private":
        return t('tours.pricing.privateTour');
      case "photoSession":
        return t('tours.pricing.photoTour');
      default:
        return t('tours.pricing.unknownPlan');
    }
  };

  const handleSelectionChange = (planType: string) => {
    setSelectedPlan(planType);
    
    // Emitir evento para comunicar con el componente TourBookingForm
    const event = new CustomEvent('plan-selected', {
      detail: { planId: planType, planName: getPlanName(planType) }
    });
    document.dispatchEvent(event);
    
    toast({
      title: t('tours.pricing.planSelected'),
      description: `${t('tours.pricing.youSelected')}: ${getPlanName(planType)}`,
      duration: 3000,
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{t('tours.pricing.selectOption')}:</h3>
      
      <RadioGroup 
        value={selectedPlan || undefined} 
        onValueChange={handleSelectionChange}
        className="gap-3"
      >
        {Object.entries(tourPlans).map(([planType, planData]) => {
          const planName = getPlanName(planType);
          const features = planData.features || [];
          const hasApiFeatures = features.length > 0;

          return (
            <div key={planType} className="relative">
              <Card className={`border p-4 ${selectedPlan === planType ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}>
                <RadioGroupItem
                  value={planType}
                  id={`plan-${planType}`}
                  className="absolute top-4 right-4"
                />
                <div className="flex flex-col">
                  <div className="flex justify-between items-start">
                    <Label
                      htmlFor={`plan-${planType}`}
                      className="text-base font-medium cursor-pointer"
                    >
                      {planName}
                    </Label>
                  </div>

                  {planData.description && (
                    <p className="mt-2 text-sm text-gray-600">{planData.description}</p>
                  )}

                  <div className="mt-3 text-sm text-gray-500">
                    {hasApiFeatures ? (
                      <ul className="space-y-1">
                        {features.map((feature, index) => (
                          <li key={index} className="flex items-center">
                            <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <>
                        {planType === "group" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.smallGroup')} {tourSlug === "alpes" ? t('tours.pricing.maxPeopleAlps') : t('tours.pricing.maxPeopleDefault')}
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.multilingualGuide')}
                            </li>
                            <li className="flex items-center">
                              <X className="w-4 h-4 text-red-500 mr-2" />
                              {t('tours.pricing.noCustomization')}
                            </li>
                          </ul>
                        )}

                        {planType === "private" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.exclusiveForYou')}
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.customizeItinerary')}
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.chooseLanguage')}
                            </li>
                          </ul>
                        )}

                        {planType === "photoSession" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.privateTourBenefits')}
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.professionalPhotographer')}
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.editedPhotos')}
                            </li>
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          );
        })}
      </RadioGroup>
      
      {selectedPlan && (
        <div className="mt-6">
          <p className="text-sm text-center text-gray-600">
            {t('tours.pricing.selectDateAndOptions')}
          </p>
        </div>
      )}
    </div>
  );
};

export default TourPricing;
