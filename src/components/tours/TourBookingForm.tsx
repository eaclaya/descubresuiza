
import React, { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Mail, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

export interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  planId?: string;
  planName?: string;
  tourImage?: string;
}

const TourBookingForm: React.FC<TourBookingFormProps> = ({ tourId, tourTitle }) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [numPeople, setNumPeople] = useState(1);
  const [planId, setPlanId] = useState<string>();
  const [planName, setPlanName] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handlePlanSelected = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setPlanId(detail.planId);
      setPlanName(detail.planName);
    };

    document.addEventListener("plan-selected", handlePlanSelected);

    return () => {
      document.removeEventListener("plan-selected", handlePlanSelected);
    };
  }, []);

  const handleRequestQuote = () => {
    if (!date) {
      toast({
        title: "Error",
        description: "Por favor selecciona una fecha para tu tour",
        variant: "destructive",
      });
      return;
    }

    if (!planId || !planName) {
      toast({
        title: "Error",
        description: "Por favor selecciona un plan",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simular envío
    setTimeout(() => {
      toast({
        title: "Solicitud enviada",
        description: "Hemos recibido tu solicitud. Te contactaremos pronto con un presupuesto personalizado.",
        duration: 5000,
      });
      setIsSubmitting(false);
      
      // Limpiar formulario
      setDate(undefined);
      setNumPeople(1);
    }, 1500);
  };
  
  // Construir URL con parámetros para el formulario de contacto
  const contactUrlWithParams = () => {
    const params = new URLSearchParams();
    params.append("tourId", tourId);
    params.append("tourTitle", tourTitle);
    if (date) {
      params.append("date", format(date, 'dd/MM/yyyy'));
    }
    if (planId) {
      params.append("planType", planId);
    }
    if (planName) {
      params.append("planName", planName);
    }
    params.append("numPeople", numPeople.toString());
    
    return `/contacto?${params.toString()}`;
  };

  return (
    <div id="booking-form" className="space-y-4">
      {planId && planName ? (
        <div className="p-3 bg-green-50 border border-green-200 rounded-md mb-4">
          <div className="flex items-start">
            <div className="mr-2 text-green-500 font-bold">✓</div>
            <div>
              <p className="font-medium">Plan seleccionado:</p>
              <p className="text-sm">{planName} - Presupuesto personalizado</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-md mb-4">
          <p className="text-sm text-amber-700">
            Por favor, selecciona un plan arriba antes de continuar con tu solicitud de presupuesto.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="date">Fecha aproximada del tour</Label>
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
          <p className="text-xs text-gray-500">Esta fecha es orientativa y podrá modificarse según disponibilidad</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="numPeople">Número aproximado de personas</Label>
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

        <div className="pt-2">
          <Button 
            asChild
            className="w-full bg-red-600 hover:bg-red-700"
            disabled={!date || !planId}
          >
            <Link to={contactUrlWithParams()}>
              <Mail className="mr-2 h-4 w-4" /> Solicitar presupuesto
            </Link>
          </Button>
          <p className="text-center text-sm mt-2 text-gray-500">
            También puedes contactarnos directamente a{" "}
            <Link to="/contacto" className="text-red-600 hover:underline">
              través de nuestro formulario
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TourBookingForm;
