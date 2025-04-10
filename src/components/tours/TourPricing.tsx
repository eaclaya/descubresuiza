import React, { useState, useEffect } from "react";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { motion } from "framer-motion";
import { toast } from "../ui/use-toast";
import { cn } from "@/lib/utils";
import AddToCartButton from "./AddToCartButton";

interface TourPricingProps {
  tourPlans: {
    group?: {
      regular: number;
      discount: number;
    };
    private?: {
      regular: number;
      discount: number;
    };
    photoSession?: {
      regular: number;
      discount: number;
    };
  };
  tourId: string;
  tourTitle: string;
  tourImage: string;
}

const TourPricing: React.FC<TourPricingProps> = ({ tourPlans, tourId, tourTitle, tourImage }) => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isPlanOpen, setIsPlanOpen] = useState(false);
  const [isPrivateOpen, setIsPrivateOpen] = useState(false);
  const [isPhotoSessionOpen, setIsPhotoSessionOpen] = useState(false);

  const handlePlanSelect = (plan: string, priceType: string) => {
    if (!tourPlans[plan]) return;
    
    const price = priceType === 'discount' ? tourPlans[plan].discount : tourPlans[plan].regular;
    
    // Creamos un evento personalizado con los datos del tour seleccionado
    const event = new CustomEvent('plan-selected', {
      detail: {
        tourId,
        plan,
        priceType,
        price,
        tourTitle,
        tourImage  // Incluimos la imagen del tour en el evento
      }
    });
    
    // Disparamos el evento para que lo escuchen otros componentes
    document.dispatchEvent(event);
    
    toast({
      title: "Plan seleccionado",
      description: `Has seleccionado el tour ${tourTitle} con el plan ${plan.charAt(0).toUpperCase() + plan.slice(1)}`,
      variant: "default",
    });
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Precios y Planes</CardTitle>
        <CardDescription>
          Elige el plan que mejor se adapte a tus necesidades.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {tourPlans?.group && (
          <Collapsible open={isPlanOpen} onOpenChange={setIsPlanOpen}>
            <div className="flex items-center justify-between py-2">
              <h3 className="text-lg font-semibold">Tour en Grupo</h3>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  {isPlanOpen ? (
                    <>
                      Menos <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Más <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="bg-muted shadow-sm">
                  <CardHeader>
                    <CardTitle>Precio Regular</CardTitle>
                    <CardDescription>Por persona</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {tourPlans.group.regular} CHF
                    </div>
                    <Button onClick={() => handlePlanSelect('group', 'regular')} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">
                      Seleccionar Plan
                    </Button>
                  </CardContent>
                </Card>
                <Card className="bg-muted shadow-sm">
                  <CardHeader>
                    <CardTitle>Precio con Descuento</CardTitle>
                    <CardDescription>Por persona (oferta limitada)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {tourPlans.group.discount} CHF
                    </div>
                    <Button onClick={() => handlePlanSelect('group', 'discount')} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">
                      Seleccionar Plan
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}

        {tourPlans?.private && (
          <Collapsible open={isPrivateOpen} onOpenChange={setIsPrivateOpen}>
            <div className="flex items-center justify-between py-2">
              <h3 className="text-lg font-semibold">Tour Privado</h3>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  {isPrivateOpen ? (
                    <>
                      Menos <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Más <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="bg-muted shadow-sm">
                  <CardHeader>
                    <CardTitle>Precio Regular</CardTitle>
                    <CardDescription>Para un grupo de hasta 7 personas</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {tourPlans.private.regular} CHF
                    </div>
                    <Button onClick={() => handlePlanSelect('private', 'regular')} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">
                      Seleccionar Plan
                    </Button>
                  </CardContent>
                </Card>
                <Card className="bg-muted shadow-sm">
                  <CardHeader>
                    <CardTitle>Precio con Descuento</CardTitle>
                    <CardDescription>Para un grupo de hasta 7 personas (oferta limitada)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {tourPlans.private.discount} CHF
                    </div>
                    <Button onClick={() => handlePlanSelect('private', 'discount')} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">
                      Seleccionar Plan
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}

        {tourPlans?.photoSession && (
          <Collapsible open={isPhotoSessionOpen} onOpenChange={setIsPhotoSessionOpen}>
            <div className="flex items-center justify-between py-2">
              <h3 className="text-lg font-semibold">Tour con Sesión de Fotos</h3>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  {isPhotoSessionOpen ? (
                    <>
                      Menos <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Más <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="bg-muted shadow-sm">
                  <CardHeader>
                    <CardTitle>Precio Regular</CardTitle>
                    <CardDescription>Incluye fotógrafo profesional</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {tourPlans.photoSession.regular} CHF
                    </div>
                    <Button onClick={() => handlePlanSelect('photoSession', 'regular')} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">
                      Seleccionar Plan
                    </Button>
                  </CardContent>
                </Card>
                <Card className="bg-muted shadow-sm">
                  <CardHeader>
                    <CardTitle>Precio con Descuento</CardTitle>
                    <CardDescription>Incluye fotógrafo profesional (oferta limitada)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {tourPlans.photoSession.discount} CHF
                    </div>
                    <Button onClick={() => handlePlanSelect('photoSession', 'discount')} className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white">
                      Seleccionar Plan
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>
      <CardFooter>
        {selectedPlan && (
          <AddToCartButton tourId={tourId} plan={selectedPlan} price={tourPlans[selectedPlan]?.regular || 0} tourTitle={tourTitle} tourImage={tourImage} />
        )}
      </CardFooter>
    </Card>
  );
};

export default TourPricing;
