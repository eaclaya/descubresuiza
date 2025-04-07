
import React, { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Check, ChevronDown, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  planId?: string;
  planName?: string;
  price?: number;
}

const TourBookingForm: React.FC<TourBookingFormProps> = ({ tourId, tourTitle }) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [numPeople, setNumPeople] = useState(1);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [planId, setPlanId] = useState<string>();
  const [planName, setPlanName] = useState<string>();
  const [price, setPrice] = useState<number>();

  useEffect(() => {
    const handlePlanSelected = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setPlanId(detail.planId);
      setPlanName(detail.planName);
      setPrice(detail.price);
    };

    document.addEventListener("plan-selected", handlePlanSelected);

    return () => {
      document.removeEventListener("plan-selected", handlePlanSelected);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date) {
      toast({
        title: "Error en el formulario",
        description: "Por favor selecciona una fecha para tu tour",
        variant: "destructive",
      });
      return;
    }

    if (!planId || !planName || !price) {
      toast({
        title: "Error en el formulario",
        description: "Por favor selecciona un plan",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulación de envío del formulario
    setTimeout(() => {
      toast({
        title: "¡Solicitud enviada!",
        description: "Hemos recibido tu solicitud de reserva. Te contactaremos pronto.",
      });
      
      setIsSubmitting(false);
      setName("");
      setEmail("");
      setPhone("");
      setNumPeople(1);
      setNotes("");
      setDate(undefined);
    }, 1500);
  };

  return (
    <div id="booking-form" className="space-y-4">
      {planId && planName && price ? (
        <div className="p-3 bg-green-50 border border-green-200 rounded-md mb-4">
          <div className="flex items-start">
            <div className="mr-2">
              <Check className="h-5 w-5 text-green-500 mt-0.5" />
            </div>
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

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div className="space-y-2">
          <Label htmlFor="name">Nombre completo</Label>
          <Input 
            id="name" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Tu nombre y apellido" 
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Correo electrónico</Label>
          <Input 
            id="email" 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="tu@email.com" 
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Teléfono (con prefijo internacional)</Label>
          <Input 
            id="phone" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            placeholder="+41 XX XXX XX XX" 
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notas o requisitos especiales (opcional)</Label>
          <Textarea 
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="¿Algún requisito especial para tu tour? Indícanos aquí." 
            className="min-h-[100px]"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full bg-red-600 hover:bg-red-700"
          disabled={isSubmitting || !date || !planId}
        >
          {isSubmitting ? "Enviando..." : "Solicitar reserva"}
        </Button>

        <p className="text-xs text-gray-500 text-center">
          Al enviar este formulario aceptas nuestra política de privacidad. 
          Tu solicitud no es una confirmación de reserva. Te contactaremos para confirmar 
          disponibilidad y realizar el pago.
        </p>
      </form>
    </div>
  );
};

export default TourBookingForm;
