
import React, { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  planId?: string;
  planName?: string;
  price?: number;
  tourImage?: string;
}

const TourBookingForm: React.FC<TourBookingFormProps> = ({ 
  tourId, 
  tourTitle, 
  planId: initialPlanId, 
  planName: initialPlanName,
  price: initialPrice,
  tourImage: initialTourImage
}) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [numPeople, setNumPeople] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [planId, setPlanId] = useState<string | undefined>(initialPlanId);
  const [planName, setPlanName] = useState<string | undefined>(initialPlanName);
  const [price, setPrice] = useState<number | undefined>(initialPrice);
  const [tourImage, setTourImage] = useState<string | undefined>(
    initialTourImage || "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png"
  );

  useEffect(() => {
    const handlePlanSelected = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setPlanId(detail.planId);
      setPlanName(detail.planName);
      setPrice(detail.price);
      setTourImage(detail.tourImage || "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png");
    };

    document.addEventListener("plan-selected", handlePlanSelected);

    return () => {
      document.removeEventListener("plan-selected", handlePlanSelected);
    };
  }, []);

  const handleAddToCart = () => {
    if (!date) {
      toast({
        title: "Error",
        description: "Por favor selecciona una fecha para tu tour",
        variant: "destructive",
      });
      return;
    }

    if (!planId || !planName || !price) {
      toast({
        title: "Error",
        description: "Por favor selecciona un plan",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Obtener el carrito actual o crear uno nuevo
      const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
      
      // Crear el item para el carrito
      const cartItem = {
        id: `${tourId}-${planId}-${Date.now()}`,
        tourId,
        tourTitle,
        planId: planId,
        planName: planName,
        price: price,
        date: date.toISOString(),
        people: numPeople,
        quantity: 1,
        addedAt: new Date().toISOString(),
        tourImage: tourImage || "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png"
      };
      
      // Agregar al carrito
      const newCart = [...currentCart, cartItem];
      localStorage.setItem('cart', JSON.stringify(newCart));
      
      // Mostrar notificación de éxito
      toast({
        title: "¡Agregado al carrito!",
        description: `${planName} ha sido agregado a tu carrito`,
        duration: 3000,
      });
      
      // Actualizar conteo del carrito
      const event = new Event('cartUpdated');
      window.dispatchEvent(event);
      
      // Limpiar formulario
      setDate(undefined);
      setNumPeople(1);
      
      setTimeout(() => {
        setIsSubmitting(false);
      }, 500);
      
    } catch (error) {
      console.error("Error al agregar al carrito:", error);
      toast({
        title: "Error",
        description: "No se pudo agregar al carrito. Intenta nuevamente.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div id="booking-form" className="space-y-4">
      {planId && planName && price ? (
        <div className="p-3 bg-green-50 border border-green-200 rounded-md mb-4">
          <div className="flex items-start">
            <div className="mr-2 text-green-500 font-bold">✓</div>
            <div>
              <p className="font-medium">Plan seleccionado:</p>
              <p className="text-sm">{planName} - CHF {price}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-md mb-4">
          <p className="text-sm text-amber-700">
            Por favor, selecciona un plan arriba antes de continuar con tu reserva.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="date">Fecha del tour</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP", { locale: es }) : <span>Selecciona una fecha</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => date < new Date()}
                locale={es}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="numPeople">Número de personas</Label>
          <div className="flex">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setNumPeople(Math.max(1, numPeople - 1))}
              className="rounded-r-none"
            >
              -
            </Button>
            <div className="flex-1 flex items-center justify-center border-y border-input">
              <span className="font-medium">{numPeople}</span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setNumPeople(Math.min(10, numPeople + 1))}
              className="rounded-l-none"
            >
              +
            </Button>
          </div>
        </div>

        <Button 
          onClick={handleAddToCart}
          className="w-full bg-red-600 hover:bg-red-700"
          disabled={isSubmitting || !date || !planId}
        >
          {isSubmitting ? (
            <>
              <span className="animate-spin mr-2">●</span> Agregando...
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" /> Agregar al carrito
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default TourBookingForm;
