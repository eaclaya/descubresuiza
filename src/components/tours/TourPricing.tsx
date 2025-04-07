
import { TourPricingProps } from "./types";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const TourPricing = ({ tourId, tourTitle, plans }: TourPricingProps) => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold">Precios y Planes</h3>
      <div className="space-y-4">
        {plans.map((plan) => (
          <Card key={plan.id} className={`relative overflow-hidden ${plan.popular ? 'border-2 border-red-500' : ''}`}>
            {plan.popular && (
              <div className="absolute top-0 right-0">
                <div className="bg-red-500 text-white px-3 py-1 flex items-center text-sm">
                  <Star className="h-3 w-3 mr-1 fill-white" /> 
                  <span>Más popular</span>
                </div>
              </div>
            )}
            <CardHeader className="pb-2">
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="text-3xl font-bold">
                  {plan.discountPrice ? (
                    <>
                      <span className="text-red-600">{plan.discountPrice} CHF</span>
                      <span className="text-lg line-through text-gray-400 ml-2">{plan.regularPrice} CHF</span>
                    </>
                  ) : (
                    <span>{plan.price} CHF</span>
                  )}
                </div>
                <p className="text-gray-600 mt-1">{plan.description}</p>
              </div>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Reservar este plan
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TourPricing;
