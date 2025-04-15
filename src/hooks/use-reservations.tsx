
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";
import { toast } from "sonner";

export interface Reservation {
  id: string;
  title: string;
  date: string;
  status: "confirmada" | "pendiente" | "cancelada" | "completada";
  location: string;
  time: string;
  people: number;
  price: number;
  image: string;
  tour_id: string;
}

export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  
  const fetchReservations = async () => {
    if (!user) {
      setReservations([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const { data: bookings, error: bookingsError } = await supabase
        .from("bookings")
        .select(`
          id, 
          booking_date, 
          number_of_people, 
          total_price, 
          status, 
          tours:tour_id (
            id, 
            title, 
            description, 
            image_url
          )
        `)
        .eq("user_id", user.id)
        .order("booking_date", { ascending: false });

      if (bookingsError) throw bookingsError;

      // Transform data to match our Reservation interface
      const formattedReservations: Reservation[] = bookings.map(booking => ({
        id: booking.id,
        title: booking.tours?.title || "Tour sin nombre",
        date: booking.booking_date,
        status: (booking.status as "confirmada" | "pendiente" | "cancelada" | "completada") || "pendiente",
        location: "Suiza",
        time: new Date(booking.booking_date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
        people: booking.number_of_people,
        price: booking.total_price,
        image: booking.tours?.image_url || "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
        tour_id: booking.tours?.id || ""
      }));

      setReservations(formattedReservations);
    } catch (err) {
      console.error("Error al cargar reservas:", err);
      setError("No pudimos cargar tus reservas. Por favor, intenta de nuevo más tarde.");
      toast.error("Error al cargar tus reservas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();

    // Configurar suscripción en tiempo real a cambios en las reservas
    if (user) {
      const channel = supabase
        .channel('bookings_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'bookings',
            filter: `user_id=eq.${user.id}`
          },
          () => {
            // Recargar las reservas cuando haya cambios
            fetchReservations();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user]);

  const cancelReservation = async (reservationId: string) => {
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status: "cancelada" })
        .eq("id", reservationId)
        .eq("user_id", user?.id);

      if (error) throw error;

      // Actualizar lista de reservas
      setReservations(prev => 
        prev.map(res => res.id === reservationId 
          ? { ...res, status: "cancelada" } 
          : res
        )
      );

      toast.success("Reserva cancelada correctamente");
      return true;
    } catch (err) {
      console.error("Error al cancelar la reserva:", err);
      toast.error("No pudimos cancelar tu reserva");
      return false;
    }
  };

  // Función para crear nueva reserva
  const createReservation = async (tourId: string, date: string, people: number, price: number) => {
    if (!user) {
      toast.error("Debes iniciar sesión para realizar una reserva");
      return null;
    }

    try {
      const { data, error } = await supabase
        .from("bookings")
        .insert({
          user_id: user.id,
          tour_id: tourId,
          booking_date: date,
          number_of_people: people,
          total_price: price,
          status: "confirmada"
        })
        .select()
        .single();

      if (error) throw error;

      toast.success("¡Reserva creada con éxito!");
      return data;
    } catch (err) {
      console.error("Error al crear la reserva:", err);
      toast.error("No pudimos procesar tu reserva");
      return null;
    }
  };

  return { 
    reservations, 
    loading, 
    error, 
    cancelReservation,
    createReservation,
    refresh: fetchReservations
  };
}
