
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, CreditCard, User, Mail, Phone, Users, MessageSquare } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAbandonedCart } from "@/hooks/useAbandonedCart";

// Define props interface
export interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  planId: string;
  planName: string;
  price: number;
}

// Define the form schema
const bookingFormSchema = z.object({
  name: z.string().min(2, { message: "Nombre es requerido" }),
  email: z.string().email({ message: "Email inválido" }),
  phone: z.string().min(6, { message: "Teléfono inválido" }),
  date: z.date({ required_error: "Fecha es requerida" }),
  people: z.number().min(1).max(7),
  comments: z.string().optional(),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar los términos y condiciones" }),
  }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

// Default form values
const defaultValues: Partial<BookingFormValues> = {
  people: 1,
  comments: "",
};

const TourBookingForm = ({ tourId, tourTitle, planId, planName, price }: TourBookingFormProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { saveUserInfo } = useAbandonedCart();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues,
  });

  const selectedDate = watch("date");
  const numberOfPeople = watch("people");
  const emailValue = watch("email");
  const nameValue = watch("name");

  // Save user info when they enter email and name
  // This is used for abandoned cart recovery
  if (emailValue && nameValue) {
    saveUserInfo(emailValue, nameValue);
  }

  const onSubmit = async (data: BookingFormValues) => {
    setLoading(true);

    try {
      // Calculate total price
      const totalPrice = price * data.people;
      
      // Format date as string for Supabase
      const formattedDate = data.date.toISOString();
      
      // Save booking to Supabase - fix the insert format
      const { data: bookingData, error } = await supabase
        .from('bookings')
        .insert({
          tour_id: tourId,
          booking_date: formattedDate,
          number_of_people: data.people,
          total_price: totalPrice,
          booking_type: planName.toLowerCase().includes('privado') ? 'private' : 'group',
          customer_name: data.name,
          customer_email: data.email,
          customer_phone: data.phone,
          comments: data.comments
        })
        .select();

      if (error) {
        throw error;
      }

      // Send confirmation email (if we have the Resend API key configured)
      try {
        await supabase.functions.invoke('send-cart-reminder', {
          body: {
            email: data.email,
            name: data.name,
            items: [{
              tourName: `${tourTitle} - ${planName}`,
              price: totalPrice,
              date: format(data.date, 'PPP', { locale: es })
            }],
            cartId: 'confirmed_booking',
            language: 'es'
          }
        });
      } catch (emailError) {
        console.error('Error sending confirmation email:', emailError);
        // Don't fail the booking if email fails
      }

      // Success message
      toast({
        title: "¡Reserva recibida!",
        description: "Te hemos enviado un correo con los detalles de tu reserva.",
        duration: 5000,
      });

      // Reset form
      reset();
    } catch (error) {
      console.error("Error creating booking:", error);
      toast({
        title: "Error en la reserva",
        description: "Ha ocurrido un error. Por favor intenta nuevamente.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Nombre completo</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              id="name"
              className="pl-10"
              placeholder="Tu nombre completo"
              {...register("name")}
            />
          </div>
          {errors.name && (
            <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              id="email"
              type="email"
              className="pl-10"
              placeholder="tu@email.com"
              {...register("email")}
            />
          </div>
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="phone">Teléfono</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              id="phone"
              type="tel"
              className="pl-10"
              placeholder="+34 XXX XXX XXX"
              {...register("phone")}
            />
          </div>
          {errors.phone && (
            <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="date">Fecha</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal relative pl-10"
              >
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                {selectedDate ? (
                  format(selectedDate, "PPP", { locale: es })
                ) : (
                  <span className="text-muted-foreground">
                    Selecciona una fecha
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => setValue("date", date as Date)}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {errors.date && (
            <p className="text-sm text-red-500 mt-1">{errors.date.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="people">Número de personas</Label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <div className="flex items-center">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 rounded-r-none"
                onClick={() => {
                  const current = numberOfPeople || 1;
                  setValue("people", Math.max(1, current - 1));
                }}
                disabled={numberOfPeople <= 1}
              >
                -
              </Button>
              <Input
                id="people"
                type="number"
                className="rounded-none text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                value={numberOfPeople || 1}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  setValue("people", value > 7 ? 7 : value < 1 ? 1 : value);
                }}
                min={1}
                max={7}
                {...register("people", { valueAsNumber: true })}
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 rounded-l-none"
                onClick={() => {
                  const current = numberOfPeople || 1;
                  setValue("people", Math.min(7, current + 1));
                }}
                disabled={numberOfPeople >= 7}
              >
                +
              </Button>
            </div>
          </div>
          {errors.people && (
            <p className="text-sm text-red-500 mt-1">{errors.people.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="comments">Comentarios o peticiones especiales</Label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 text-gray-400 h-4 w-4" />
            <Textarea
              id="comments"
              className="min-h-24 pl-10 pt-2"
              placeholder="Información adicional para tu reserva..."
              {...register("comments")}
            />
          </div>
        </div>

        <div className="flex items-start space-x-2">
          <Checkbox
            id="termsAccepted"
            className="mt-1"
            onCheckedChange={(checked) => {
              setValue("termsAccepted", checked as true);
            }}
          />
          <Label htmlFor="termsAccepted" className="text-sm leading-tight">
            Acepto los{" "}
            <a href="/terminos" className="text-red-600 hover:underline">
              términos y condiciones
            </a>{" "}
            y autorizo el procesamiento de mis datos personales conforme a la{" "}
            <a href="/privacidad" className="text-red-600 hover:underline">
              política de privacidad
            </a>
            .
          </Label>
        </div>
        {errors.termsAccepted && (
          <p className="text-sm text-red-500 mt-1">
            {errors.termsAccepted.message}
          </p>
        )}
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm text-gray-500">Precio total</p>
            <p className="text-xl font-bold">
              CHF {(price * (numberOfPeople || 1)).toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Plan seleccionado</p>
            <p className="font-medium">{planName}</p>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="animate-spin mr-2">●</span> Procesando...
            </>
          ) : (
            <>
              <CreditCard className="mr-2 h-4 w-4" /> Completar reserva
            </>
          )}
        </Button>

        <p className="text-xs text-center text-gray-500 mt-4">
          Tus datos están seguros. No se realizará ningún cargo hasta confirmar la disponibilidad.
        </p>
      </div>
    </form>
  );
};

export default TourBookingForm;
