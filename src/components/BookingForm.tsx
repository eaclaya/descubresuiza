
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { CalendarIcon, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTourDetailData } from '@/hooks/useTourDetailData';

interface BookingFormProps {
  tourId?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({ tourId }) => {
  const [date, setDate] = useState<Date>();
  const [people, setPeople] = useState<string>("2");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { tour } = useTourDetailData(tourId);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date) {
      toast({
        title: "Fecha requerida",
        description: "Por favor, selecciona una fecha para tu reserva.",
        variant: "destructive"
      });
      return;
    }
    
    if (!name || !email || !phone) {
      toast({
        title: "Datos incompletos",
        description: "Por favor, completa todos los campos requeridos.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulamos el envío del formulario
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mostramos una confirmación
      toast({
        title: "Reserva recibida",
        description: "Hemos recibido tu solicitud de reserva. Te contactaremos pronto para confirmar los detalles.",
        variant: "default"
      });
      
      // Limpiamos el formulario
      setDate(undefined);
      setPeople("2");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (error) {
      toast({
        title: "Error al procesar la reserva",
        description: "Hubo un problema al enviar tu solicitud. Por favor, intenta de nuevo más tarde.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="date">Fecha de visita</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
              id="date"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, 'PPP', { locale: es }) : <span>Selecciona una fecha</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
              disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
            />
          </PopoverContent>
        </Popover>
      </div>
      
      <div>
        <Label htmlFor="people">Número de personas</Label>
        <Select value={people} onValueChange={setPeople}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: tour?.max_people || 8 }, (_, i) => i + 1).map(num => (
              <SelectItem key={num} value={num.toString()}>
                {num} {num === 1 ? 'persona' : 'personas'}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="name">Nombre completo*</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre completo"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="email">Correo electrónico*</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="phone">Teléfono*</Label>
        <Input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+41 76 123 45 67"
          required
        />
      </div>
      
      <div>
        <Label htmlFor="message">Mensaje o solicitudes especiales</Label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Cuéntanos tus necesidades especiales o dudas..."
        />
      </div>
      
      <div className="pt-2">
        <Button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Procesando...' : 'Reservar ahora'}
        </Button>
      </div>
      
      <p className="text-xs text-gray-500 text-center">
        Al reservar, aceptas nuestros <a href="/terminos-condiciones" className="text-red-600 hover:underline">Términos y Condiciones</a> y <a href="/politica-privacidad" className="text-red-600 hover:underline">Política de Privacidad</a>.
      </p>
    </form>
  );
};

export default BookingForm;
