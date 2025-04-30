
import React, { useState } from "react";
import { Check, X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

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
  
  // Construir URL con parámetros para el formulario de contacto
  const contactUrlWithParams = () => {
    const params = new URLSearchParams();
    params.append("tourId", tourId);
    params.append("tourTitle", tourTitle);
    
    if (selectedPlan) {
      params.append("planType", selectedPlan);
      params.append("planName", getPlanName(selectedPlan));
    }
    
    return `/contacto?${params.toString()}`;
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
          <Button 
            className="w-full bg-red-600 hover:bg-red-700 flex items-center justify-center gap-2"
            asChild
          >
            <Link to={contactUrlWithParams()}>
              <Mail className="h-4 w-4" />
              Solicitar presupuesto personalizado
            </Link>
          </Button>
          <p className="text-sm text-center mt-2 text-gray-500">
            Te enviaremos un presupuesto detallado según tus preferencias y fechas.
          </p>
        </div>
      )}
    </div>
  );
};

export default TourPricing;
