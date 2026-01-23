import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from 'react-i18next';

interface ManualPrices {
  '1'?: number | null;
  '2'?: number | null;
  '3'?: number | null;
  '4'?: number | null;
  '5'?: number | null;
  '6'?: number | null;
  '7'?: number | null;
  '8'?: number | null;
}

interface TourPlanOption {
  regular: number;
  discount: number;
  adultPrice?: number;
  childPrice?: number;
  pricingMode?: 'per_person' | 'manual';
  manualPrices?: ManualPrices | null;
  features?: string[];
  description?: string;
  allowDirectPayment?: boolean;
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
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const hasDispatchedInitial = useRef(false);

  const toNumber = (value: number | string | undefined | null) => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    return Number.isFinite(num) ? Number(num) : 0;
  };

  const getPlanName = (planType: string): string => {
    switch (planType) {
      case 'group':
        return t('tours.pricing.groupTour');
      case 'private':
        return t('tours.pricing.privateTour');
      case 'photoSession':
        return t('tours.pricing.photoTour');
      default:
        return t('tours.pricing.unknownPlan');
    }
  };

  const dispatchPlanSelection = (planType: string, options?: { silent?: boolean }) => {
    const plan = (tourPlans as any)[planType];
    const pricingMode = plan?.pricingMode ?? 'per_person';
    const event = new CustomEvent('plan-selected', {
      detail: {
        planId: planType,
        planName: getPlanName(planType),
        pricingMode: pricingMode,
        adultPrice: plan?.adultPrice ?? plan?.regular,
        childPrice: plan?.childPrice ?? plan?.discount,
        manualPrices: pricingMode === 'manual' ? plan?.manualPrices : null,
        allowDirectPayment: !!plan?.allowDirectPayment
      }
    });
    document.dispatchEvent(event);

    if (!options?.silent) {
      toast({
        title: t('tours.pricing.planSelected'),
        description: `${t('tours.pricing.youSelected')}: ${getPlanName(planType)}`,
        duration: 3000
      });
    }
  };

  const getDefaultPlanType = () => {
    if (tourPlans.group) return 'group';
    if (tourPlans.private) return 'private';
    if (tourPlans.photoSession) return 'photoSession';
    return null;
  };

  // Ensure a default plan is set whenever plans change
  useEffect(() => {
    const defaultPlan = getDefaultPlanType();
    if (!defaultPlan) return;

    setSelectedPlan((current) => current ?? defaultPlan);
  }, [tourPlans]);

  // Emit selection when the selected plan changes
  useEffect(() => {
    if (!selectedPlan) return;

    const silent = !hasDispatchedInitial.current;
    hasDispatchedInitial.current = true;
    dispatchPlanSelection(selectedPlan, { silent });
  }, [selectedPlan]);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{t('tours.pricing.selectOption')}:</h3>

      <RadioGroup value={selectedPlan || undefined} onValueChange={(value) => setSelectedPlan(value)} className="gap-3">
        {Object.entries(tourPlans).map(([planType, planData]) => {
          const planName = getPlanName(planType);
          const features = planData.features || [];
          const hasApiFeatures = features.length > 0;
          const pricingMode = planData.pricingMode ?? 'per_person';
          const isManualPricing = pricingMode === 'manual';
          const adultPrice = toNumber(planData.adultPrice ?? planData.regular);
          const childPrice = toNumber(planData.childPrice ?? planData.discount ?? planData.regular);
          const manualPrices = planData.manualPrices;
          const directPayment = !!planData.allowDirectPayment;
          const handleSelect = () => setSelectedPlan(planType);

          // Get min and max manual prices for display
          const getManualPriceRange = () => {
            if (!manualPrices) return null;
            const prices = Object.values(manualPrices).filter((p): p is number => p !== null && p !== undefined);
            if (prices.length === 0) return null;
            return { min: Math.min(...prices), max: Math.max(...prices) };
          };
          const manualPriceRange = isManualPricing ? getManualPriceRange() : null;

          return (
            <div key={planType} className="relative">
              <Card
                className={`border p-4 cursor-pointer ${selectedPlan === planType ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                onClick={handleSelect}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect();
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={selectedPlan === planType}
              >
                <RadioGroupItem value={planType} id={`plan-${planType}`} className="absolute top-4 right-4" />
                <div className="flex flex-col">
                  <div className="flex justify-between items-start">
                    <Label htmlFor={`plan-${planType}`} className="text-base font-medium cursor-pointer">
                      {planName}
                    </Label>
                  </div>

                  {planData.description && <p className="mt-2 text-sm text-gray-600">{planData.description}</p>}

                  <div className="mt-2 text-sm text-gray-800">
                    {isManualPricing && manualPriceRange ? (
                      <>
                        <div className="font-semibold">
                          {t('tours.pricing.priceFrom', { defaultValue: 'Desde' })}: CHF {manualPriceRange.min.toFixed(2)}
                        </div>
                        <div className="text-gray-600 text-xs">
                          {t('tours.pricing.priceByGroupSize', { defaultValue: 'Precio según número de personas (1-8)' })}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="font-semibold">
                          {t('tours.pricing.adultFrom')}: CHF {adultPrice.toFixed(2)}
                        </div>
                        <div className="text-gray-600">
                          {t('tours.pricing.childFrom')}: CHF {childPrice.toFixed(2)}
                        </div>
                      </>
                    )}
                  </div>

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
                        {planType === 'group' && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              {t('tours.pricing.smallGroup')}{' '}
                              {tourSlug === 'alpes' ? t('tours.pricing.maxPeopleAlps') : t('tours.pricing.maxPeopleDefault')}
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

                        {planType === 'private' && (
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

                        {planType === 'photoSession' && (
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
          <p className="text-sm text-center text-gray-600">{t('tours.pricing.selectDateAndOptions')}</p>
        </div>
      )}
    </div>
  );
};

export default TourPricing;
