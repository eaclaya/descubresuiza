
import React, { useState } from "react";
import { Check, X } from "lucide-react";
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
  tourPlans: {
    group?: TourPlanOption;
    private?: TourPlanOption;
    photoSession?: TourPlanOption;
  };
  tourId: string;
  tourTitle: string;
  tourImage?: string;
}

const TourPricing: React.FC<TourPricingProps> = ({ tourPlans, tourId, tourTitle, tourImage }) => {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(
    tourPlans.group ? "group" : tourPlans.private ? "private" : "photoSession"
  );

  const getPlanName = (planType: string): string => {
    switch (planType) {
      case "group":
        return "Tour en grupo";
      case "private":
        return "Tour privado";
      case "photoSession":
        return "Tour con fotógrafo";
      default:
        return "Plan desconocido";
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
      title: "Plan seleccionado",
      description: `Has seleccionado: ${getPlanName(planType)}`,
      duration: 3000,
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Selecciona una opción:</h3>
      
      <RadioGroup 
        value={selectedPlan || undefined} 
        onValueChange={handleSelectionChange}
        className="gap-3"
      >
        {Object.keys(tourPlans).map((planType) => {
          const planName = getPlanName(planType);
          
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
                  
                  <div className="mt-3 text-sm text-gray-500">
                    {planType === "group" && (
                      <ul className="space-y-1">
                        <li className="flex items-center">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Grupo pequeño {tourId === "alpes" ? "(máx. 8 personas)" : "(máx. 7 personas)"}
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
            Selecciona una fecha y opciones adicionales a continuación para continuar con tu reserva.
          </p>
        </div>
      )}
    </div>
  );
};

export default TourPricing;
