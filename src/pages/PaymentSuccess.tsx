
import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, FileDown, Settings, ShoppingBag, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/components/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useTranslation } from 'react-i18next';

interface Order {
  id: string;
  tour_name: string;
  tour_date: string;
  people: number;
  meeting_point: string;
  amount: number;
}

interface AdditionalProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
}

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { user } = useAuth();
  const { t } = useTranslation();
  const sessionId = searchParams.get('session_id');
  const [order, setOrder] = useState<Order | null>(null);
  const [additionalProducts, setAdditionalProducts] = useState<AdditionalProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!orderNumber && !sessionId) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);

        // Try to find order by order_number first, then by session_id
        let query = supabase.from('orders').select('*');

        if (orderNumber) {
          query = query.eq('order_number', orderNumber);
        } else if (sessionId) {
          query = query.eq('stripe_session_id', sessionId);
        }

        const { data: orderData, error } = await query.single();

        if (error || !orderData) {
          toast({
            variant: "destructive",
            title: t('common.error'),
            description: t('payment.orderNotFound'),
          });
          setIsLoading(false);
          return;
        }

        setOrder(orderData);
        
        // Enviar correo de confirmación
        await supabase.functions.invoke('send-confirmation', {
          body: { orderId: orderData.id }
        });

        // Cargar productos adicionales sugeridos
        const { data: products } = await supabase
          .from('additional_products')
          .select('*')
          .eq('active', true)
          .limit(3);

        if (products) {
          setAdditionalProducts(products);
        }

        // Si hay un usuario logueado, mostrar un mensaje de bienvenida personalizado
        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('first_name')
            .eq('id', user.id)
            .single();
            
          if (profile?.first_name) {
            toast({
              title: `¡Gracias por tu reserva, ${profile.first_name}!`,
              description: "Tu reserva ha sido confirmada correctamente",
            });
          }
        }
      } catch (err) {
        console.error("Error al cargar los detalles de la reserva:", err);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Hubo un problema al procesar tu reserva. Por favor, contacta con soporte.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderNumber, sessionId, toast, user, t]);

  const addToCalendar = () => {
    if (!order) return;

    const eventTitle = `Tour: ${order.tour_name}`;
    const startDate = new Date(order.tour_date);
    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // Asumimos 4 horas de duración
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate.toISOString().replace(/[-:]/g, '').replace(/\.\d\d\d/g, '')}/${endDate.toISOString().replace(/[-:]/g, '').replace(/\.\d\d\d/g, '')}&details=${encodeURIComponent(`Punto de encuentro: ${order.meeting_point}`)}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const shareReservation = async () => {
    if (!order) return;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Mi reserva con Descubre Suiza: ${order.tour_name}`,
          text: `¡He reservado un tour con Descubre Suiza! Fecha: ${formatDate(order.tour_date)}`,
          url: window.location.href,
        });
      } else {
        // Fallback para navegadores que no soportan Web Share API
        navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Enlace copiado",
          description: "El enlace de tu reserva ha sido copiado al portapapeles",
        });
      }
    } catch (error) {
      console.error("Error compartiendo la reserva:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-4xl mx-auto p-8">
            <CardContent className="space-y-6">
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">{t('payment.loadingOrder')}</p>
                </div>
              ) : order ? (
                <>
                  <div className="text-center mb-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {t('payment.bookingConfirmed')}
                    </h1>
                    <p className="text-gray-600">
                      {t('payment.confirmationEmailSent')}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">{t('payment.bookingDetails')}</h2>
                    <div className="space-y-3">
                      <p><strong>{t('payment.tour')}:</strong> {order.tour_name}</p>
                      <p><strong>{t('payment.date')}:</strong> {formatDate(order.tour_date)}</p>
                      <p><strong>{t('payment.people')}:</strong> {order.people}</p>
                      <p><strong>{t('payment.meetingPoint')}:</strong> {order.meeting_point}</p>
                      <p><strong>{t('payment.totalPaid')}:</strong> CHF {(order.amount / 100).toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center mt-6">
                    <Button onClick={addToCalendar} variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      {t('payment.addToCalendar')}
                    </Button>
                    <Button onClick={shareReservation} variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      {t('payment.shareBooking')}
                    </Button>
                    <Button onClick={() => navigate('/dashboard')} variant="default" className="bg-red-600 hover:bg-red-700">
                      <Settings className="w-4 h-4 mr-2" />
                      {t('payment.manageBooking')}
                    </Button>
                  </div>

                  {additionalProducts.length > 0 && (
                    <div className="mt-12">
                      <h3 className="text-xl font-semibold mb-6">{t('payment.enhanceExperience')}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {additionalProducts.map((product) => (
                          <Card key={product.id} className="overflow-hidden">
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-full h-48 object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "/placeholder.svg";
                              }}
                            />
                            <CardContent className="p-4">
                              <h4 className="font-semibold mb-2">{product.name}</h4>
                              <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                              <p className="font-semibold mb-4">CHF {(product.price / 100).toFixed(2)}</p>
                              <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => navigate(`/checkout?product=${product.id}`)}
                              >
                                <ShoppingBag className="w-4 h-4 mr-2" />
                                {t('payment.addProduct')}
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                    <h4 className="font-semibold mb-2">{t('payment.importantInfo')}</h4>
                    <ul className="space-y-2">
                      <li>• {t('payment.freeCancellation')}</li>
                      <li>• {t('payment.reminderSent')}</li>
                      <li>• {t('payment.contactSupport')}</li>
                    </ul>
                  </div>
                </>
              ) : (
                <div className="text-center py-10">
                  <AlertCircle className="h-16 w-16 text-amber-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">{t('payment.orderNotFoundTitle')}</h3>
                  <p className="text-gray-500 max-w-md mx-auto mb-6">
                    {t('payment.orderNotFoundDescription')}
                  </p>
                  <Button
                    onClick={() => navigate('/contacto')}
                    className="bg-red-600 hover:bg-red-700 text-white mr-2"
                  >
                    {t('payment.contactSupport')}
                  </Button>
                  <Button
                    onClick={() => navigate('/')}
                    variant="outline"
                  >
                    {t('payment.backToHome')}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}

// Componente para mostrar mensajes de alerta
const AlertCircle = ({ className = "" }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);
