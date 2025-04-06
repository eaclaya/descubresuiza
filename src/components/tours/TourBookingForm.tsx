
import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CalendarIcon, Users, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from '@/components/ui/form';
import { DialogFooter } from '@/components/ui/dialog';
import { toast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  selectedDate: Date | undefined;
  numberOfPeople: number;
  price: number;
  onClose: () => void;
}

const bookingFormSchema = z.object({
  name: z.string().min(3, { message: 'El nombre es demasiado corto' }),
  email: z.string().email({ message: 'Dirección de email inválida' }),
  phone: z.string().min(6, { message: 'Número de teléfono inválido' }),
  specialRequests: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const TourBookingForm = ({
  tourId,
  tourTitle,
  selectedDate,
  numberOfPeople,
  price,
  onClose
}: TourBookingFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  
  const totalPrice = price * numberOfPeople;
  
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      specialRequests: '',
    },
  });
  
  const onSubmit = async (data: BookingFormValues) => {
    if (!selectedDate) {
      toast({
        title: "Error",
        description: "Por favor selecciona una fecha para el tour",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Comprobar si el usuario está autenticado
      const { data: authData } = await supabase.auth.getSession();
      
      if (!authData.session) {
        // Si no está autenticado, mostrar mensaje y redirigir al login
        toast({
          title: "Inicia sesión para continuar",
          description: "Necesitas iniciar sesión para completar tu reserva",
        });
        
        // Guardar los datos de la reserva en localStorage para recuperarlos después
        localStorage.setItem('pendingBooking', JSON.stringify({
          tourId,
          tourTitle,
          selectedDate: selectedDate.toISOString(),
          numberOfPeople,
          price,
          userData: data
        }));
        
        navigate('/login?redirect=booking');
        onClose();
        return;
      }
      
      // Si está autenticado, crear la reserva
      const { data: bookingData, error } = await supabase.from('bookings').insert({
        tour_id: tourId,
        user_id: authData.session.user.id,
        booking_date: selectedDate.toISOString(),
        number_of_people: numberOfPeople,
        total_price: totalPrice,
        booking_type: 'online',
        status: 'pending'
      }).select();
      
      if (error) {
        throw error;
      }
      
      toast({
        title: "¡Reserva realizada con éxito!",
        description: `Tu reserva para ${format(selectedDate, 'PPP', { locale: es })} ha sido registrada.`,
      });
      
      onClose();
      // Opcional: Redirigir al usuario a una página de confirmación
      // navigate('/booking-confirmation');
      
    } catch (error) {
      console.error('Error al crear la reserva:', error);
      toast({
        title: "Error en la reserva",
        description: "No se pudo completar la reserva. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="bg-gray-50 rounded-md p-3 mb-4">
          <h3 className="font-medium text-gray-900">{tourTitle}</h3>
          <div className="mt-2 text-sm text-gray-500 space-y-1">
            {selectedDate && (
              <div className="flex items-center">
                <CalendarIcon className="h-4 w-4 mr-2" />
                {format(selectedDate, 'PPP', { locale: es })}
              </div>
            )}
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              {numberOfPeople} {numberOfPeople === 1 ? 'persona' : 'personas'}
            </div>
            <div className="flex items-center font-medium">
              <CreditCard className="h-4 w-4 mr-2" />
              Total: {totalPrice.toFixed(2)} CHF
            </div>
          </div>
        </div>
        
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre completo</FormLabel>
              <FormControl>
                <Input placeholder="Juan Pérez" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="tu@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teléfono</FormLabel>
              <FormControl>
                <Input placeholder="+41 XX XXX XX XX" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="specialRequests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Peticiones especiales (opcional)</FormLabel>
              <FormControl>
                <Input placeholder="Ej: Restricciones alimentarias, accesibilidad..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Procesando..." : "Confirmar reserva"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
};

export default TourBookingForm;
