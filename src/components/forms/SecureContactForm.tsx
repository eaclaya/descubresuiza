import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface ContactFormData {
  nombre: string;
  email: string;
  telefono?: string;
  tour_interes?: string;
  fecha_viaje?: string;
  num_personas: number;
  mensaje: string;
}

// Input sanitization function
const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

// Email validation
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
};

const SecureContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    defaultValues: {
      nombre: '',
      email: '',
      telefono: '',
      tour_interes: '',
      fecha_viaje: '',
      num_personas: 1,
      mensaje: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setIsSubmitting(true);

      // Input validation and sanitization
      if (!data.nombre || data.nombre.length < 2 || data.nombre.length > 100) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "El nombre debe tener entre 2 y 100 caracteres",
        });
        return;
      }

      if (!isValidEmail(data.email)) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Por favor, introduce un email válido",
        });
        return;
      }

      if (data.telefono && (data.telefono.length < 9 || data.telefono.length > 15)) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "El teléfono debe tener entre 9 y 15 dígitos",
        });
        return;
      }

      if (!data.mensaje || data.mensaje.length < 10 || data.mensaje.length > 1000) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "El mensaje debe tener entre 10 y 1000 caracteres",
        });
        return;
      }

      if (data.num_personas < 1 || data.num_personas > 50) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "El número de personas debe estar entre 1 y 50",
        });
        return;
      }

      // Sanitize all string inputs
      const sanitizedData = {
        nombre: sanitizeInput(data.nombre),
        email: data.email.trim().toLowerCase(),
        telefono: data.telefono ? sanitizeInput(data.telefono) : null,
        tour_interes: data.tour_interes ? sanitizeInput(data.tour_interes) : null,
        fecha_viaje: data.fecha_viaje || null,
        num_personas: data.num_personas,
        mensaje: sanitizeInput(data.mensaje),
      };

      // Rate limiting check (simple client-side check)
      const lastSubmission = localStorage.getItem('lastContactFormSubmission');
      if (lastSubmission) {
        const timeSinceLastSubmission = Date.now() - parseInt(lastSubmission);
        if (timeSinceLastSubmission < 60000) { // 1 minute
          toast({
            variant: "destructive",
            title: "Error",
            description: "Por favor, espera un minuto antes de enviar otro formulario",
          });
          return;
        }
      }

      const { error } = await supabase
        .from('contact_forms')
        .insert([sanitizedData]);

      if (error) {
        console.error('Error submitting form:', error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo.",
        });
        return;
      }

      // Store submission time for rate limiting
      localStorage.setItem('lastContactFormSubmission', Date.now().toString());

      // Send notification to admin
      try {
        await supabase.functions.invoke('send-admin-notification', {
          body: {
            type: 'contact',
            data: sanitizedData
          }
        });
      } catch (notificationError) {
        console.error('Error sending notification:', notificationError);
        // Don't fail the form submission if notification fails
      }

      toast({
        title: "¡Mensaje enviado!",
        description: "Hemos recibido tu consulta. Te responderemos pronto.",
      });

      form.reset();
    } catch (error) {
      console.error('Error:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="nombre"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre completo *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Tu nombre" 
                    {...field}
                    maxLength={100}
                    disabled={isSubmitting}
                  />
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
                <FormLabel>Email *</FormLabel>
                <FormControl>
                  <Input 
                    type="email" 
                    placeholder="tu@email.com" 
                    {...field}
                    maxLength={254}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="telefono"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Teléfono</FormLabel>
                <FormControl>
                  <Input 
                    type="tel" 
                    placeholder="+34 123 456 789" 
                    {...field}
                    maxLength={15}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="num_personas"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Número de personas</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min="1" 
                    max="50"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="tour_interes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tour de interés</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un tour" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="alpes-suizos">Alpes Suizos</SelectItem>
                  <SelectItem value="lagos-glaciares">Lagos y Glaciares</SelectItem>
                  <SelectItem value="ciudades-historicas">Ciudades Históricas</SelectItem>
                  <SelectItem value="tour-personalizado">Tour Personalizado</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fecha_viaje"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fecha preferida de viaje</FormLabel>
              <FormControl>
                <Input 
                  type="date" 
                  {...field}
                  min={new Date().toISOString().split('T')[0]}
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mensaje"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mensaje *</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Cuéntanos sobre tu viaje ideal..."
                  className="min-h-[120px]"
                  {...field}
                  maxLength={1000}
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          className="w-full bg-red-600 hover:bg-red-700"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
        </Button>
      </form>
    </Form>
  );
};

export default SecureContactForm;
