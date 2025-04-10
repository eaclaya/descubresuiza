
import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface TourPlanOption {
  regular: number;
  discount: number;
}

export interface TourPricingProps {
  tourPlans?: {
    group?: TourPlanOption;
    private?: TourPlanOption;
    photoSession?: TourPlanOption;
  };
  tourId?: string;
  tourTitle?: string;
  basePrice?: number; // Added basePrice prop
  currency?: string; // Added currency prop
}

const TourPricing: React.FC<TourPricingProps> = ({ 
  tourPlans = {}, 
  tourId = "", 
  tourTitle = "",
  basePrice,
  currency = "CHF"
}) => {
  const { toast } = useToast();
  
  // Use empty object as default if tourPlans is not provided
  const plans = basePrice ? {
    basic: { regular: basePrice * 1.2, discount: basePrice }
  } : tourPlans;
  
  const [selectedPlan, setSelectedPlan] = useState<string | null>(
    Object.keys(plans)[0] || null
  );

  const getPrice = (planType: string) => {
    if (basePrice && planType === 'basic') {
      return { regular: basePrice * 1.2, discount: basePrice };
    }
    
    if (!planType || !tourPlans || !tourPlans[planType as keyof typeof tourPlans]) {
      return { regular: 0, discount: 0 };
    }
    
    return tourPlans[planType as keyof typeof tourPlans] as TourPlanOption;
  };

  const getPlanName = (planType: string): string => {
    switch (planType) {
      case "group":
        return "Tour en grupo";
      case "private":
        return "Tour privado";
      case "photoSession":
        return "Tour con fotógrafo";
      case "basic":
        return "Plan Básico";
      default:
        return "Plan desconocido";
    }
  };

  const handleSelectionChange = (planType: string) => {
    setSelectedPlan(planType);
    
    toast({
      title: "Plan seleccionado",
      description: `Has seleccionado: ${getPlanName(planType)}`,
      duration: 3000,
    });
  };

  const calculateSavings = (regular: number, discount: number): number => {
    return regular - discount;
  };

  const calculatePercentage = (regular: number, discount: number): number => {
    return Math.round(((regular - discount) / regular) * 100);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Selecciona una opción:</h3>
      
      <RadioGroup 
        value={selectedPlan || undefined} 
        onValueChange={handleSelectionChange}
        className="gap-3"
      >
        {Object.keys(plans).map((planType) => {
          const prices = getPrice(planType);
          const planName = getPlanName(planType);
          const savings = calculateSavings(prices.regular, prices.discount);
          const percentage = calculatePercentage(prices.regular, prices.discount);
          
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
                  
                  {prices && (
                    <div className="mt-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-red-600">
                          {currency} {prices.discount}
                        </span>
                        {prices.regular > prices.discount && (
                          <span className="text-sm text-gray-500 line-through">
                            {currency} {prices.regular}
                          </span>
                        )}
                        
                        {savings > 0 && (
                          <Badge variant="secondary" className="ml-2">
                            -{percentage}%
                          </Badge>
                        )}
                      </div>
                      
                      <div className="mt-3 text-sm text-gray-500">
                        {planType === "group" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Grupo pequeño (máx. 7 personas)
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Guía multilingüe
                            </li>
                            <li className="flex items-center">
                              <X className="w-4 h-4 text-red-500 mr-2" />
                              Sin personalización
                            </li>
                          </ul>
                        )}
                        
                        {planType === "private" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Exclusivo para ti y tus acompañantes
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Personaliza el itinerario
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Elige tu idioma preferido
                            </li>
                          </ul>
                        )}
                        
                        {planType === "photoSession" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Tour privado con todas sus ventajas
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Fotógrafo profesional incluido
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Recibe 50+ fotos editadas
                            </li>
                          </ul>
                        )}
                        
                        {planType === "basic" && (
                          <ul className="space-y-1">
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Acceso a todas las atracciones principales
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Guía en español
                            </li>
                            <li className="flex items-center">
                              <Check className="w-4 h-4 text-green-500 mr-2" />
                              Transporte incluido
                            </li>
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          );
        })}
      </RadioGroup>
      
      {selectedPlan && (
        <div className="mt-6">
          <Button 
            className="w-full bg-red-600 hover:bg-red-700"
            onClick={() => {
              const planPrice = getPrice(selectedPlan).discount;
              
              document.getElementById("booking-form")?.scrollIntoView({ 
                behavior: "smooth",
                block: "start" 
              });
              
              // Dispatch custom event for the booking form
              const event = new CustomEvent("plan-selected", { 
                detail: { 
                  planId: selectedPlan,
                  planName: getPlanName(selectedPlan),
                  tourId: tourId,
                  tourTitle: tourTitle,
                  price: planPrice
                } 
              });
              document.dispatchEvent(event);
            }}
          >
            Continuar con la reserva
          </Button>
        </div>
      )}
    </div>
  );
};

export default TourPricing;
