
import React from "react";
import { Badge } from "@/components/ui/badge";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Users, Calendar, Camera, Check } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

export interface TourPlan {
  id: string;
  name: string;
  regularPrice: number;
  discountPrice: number;
  description: string;
  type: "grupal" | "privado" | "privado-foto";
  maxPeople: number;
  isPromoted?: boolean;
}

interface TourPricingProps {
  plans: TourPlan[];
  tourId: string;
  tourTitle: string;
}

const TourPricing: React.FC<TourPricingProps> = ({ plans, tourId, tourTitle }) => {
  if (!plans || plans.length === 0) {
    return (
      <div className="mt-6">
        <h2 className="text-2xl font-bold mb-4">Planes y Precios</h2>
        <p className="text-gray-500">No hay planes disponibles actualmente.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-6">Planes y Precios</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map(plan => (
          <Card key={plan.id} className={`overflow-hidden transition-all duration-300 hover:shadow-lg border ${plan.isPromoted ? 'border-red-200 shadow-md ring-1 ring-red-100' : 'border-gray-200'}`}>
            {plan.isPromoted && (
              <div className="bg-red-600 text-white text-center py-1.5 text-sm font-medium">
                Más popular
              </div>
            )}
            
            <CardHeader className={`bg-gray-50 border-b py-4 ${plan.isPromoted ? 'bg-red-50 border-red-100' : 'border-gray-100'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg font-bold">{plan.name}</CardTitle>
                  <CardDescription className="mt-1.5">
                    {plan.type === "grupal" && (
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1.5 text-gray-500" />
                        Tour en grupo (máx. {plan.maxPeople} personas)
                      </span>
                    )}
                    {plan.type === "privado" && (
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1.5 text-gray-500" />
                        Tour privado (máx. {plan.maxPeople} personas)
                      </span>
                    )}
                    {plan.type === "privado-foto" && (
                      <span className="flex items-center">
                        <Camera className="h-4 w-4 mr-1.5 text-gray-500" />
                        Tour privado con sesión fotográfica
                      </span>
                    )}
                  </CardDescription>
                </div>
                
                {plan.discountPrice < plan.regularPrice && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                    ¡Oferta!
                  </Badge>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="pt-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold">CHF {plan.discountPrice.toFixed(0)}</span>
                {plan.discountPrice < plan.regularPrice && (
                  <span className="text-sm text-gray-500 line-through">CHF {plan.regularPrice.toFixed(0)}</span>
                )}
              </div>
              
              <p className="text-sm text-gray-600 mb-4">por persona</p>
              
              <Separator className="my-4" />
              
              <div className="text-sm space-y-3">
                <p className="text-gray-700">{plan.description}</p>
              </div>
            </CardContent>
            
            <CardFooter className="pt-0 pb-6">
              <AddToCartButton 
                tourId={tourId}
                tourTitle={tourTitle}
                plan={plan}
              />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TourPricing;
