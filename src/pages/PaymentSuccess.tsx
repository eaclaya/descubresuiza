
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, FileDown, Settings, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';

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
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [order, setOrder] = useState<Order | null>(null);
  const [additionalProducts, setAdditionalProducts] = useState<AdditionalProduct[]>([]);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!sessionId) return;

      const { data: orderData } = await supabase
        .from('orders')
        .select('*')
        .eq('stripe_session_id', sessionId)
        .single();

      if (orderData) {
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
      }
    };

    fetchOrderDetails();
  }, [sessionId]);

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
              {order ? (
                <>
                  <div className="text-center mb-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      ¡Tu reserva está confirmada!
                    </h1>
                    <p className="text-gray-600">
                      Hemos enviado un correo electrónico con los detalles de tu reserva
                    </p>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">Detalles de la reserva:</h2>
                    <div className="space-y-3">
                      <p><strong>Tour:</strong> {order.tour_name}</p>
                      <p><strong>Fecha:</strong> {formatDate(order.tour_date)}</p>
                      <p><strong>Personas:</strong> {order.people}</p>
                      <p><strong>Punto de encuentro:</strong> {order.meeting_point}</p>
                      <p><strong>Total pagado:</strong> CHF {(order.amount / 100).toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center mt-6">
                    <Button onClick={addToCalendar} variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      Añadir al calendario
                    </Button>
                    <Button onClick={() => navigate('/dashboard')} variant="default">
                      <Settings className="w-4 h-4 mr-2" />
                      Gestionar reserva
                    </Button>
                  </div>

                  {additionalProducts.length > 0 && (
                    <div className="mt-12">
                      <h3 className="text-xl font-semibold mb-6">Mejora tu experiencia:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {additionalProducts.map((product) => (
                          <Card key={product.id} className="overflow-hidden">
                            <img 
                              src={product.image_url} 
                              alt={product.name}
                              className="w-full h-48 object-cover"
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
                                Añadir
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                    <h4 className="font-semibold mb-2">Información importante:</h4>
                    <ul className="space-y-2">
                      <li>• Cancelación gratuita hasta 24 horas antes del tour</li>
                      <li>• Te enviaremos un recordatorio el día anterior al tour</li>
                      <li>• Para cualquier duda, contáctanos vía WhatsApp o email</li>
                    </ul>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Cargando detalles de la reserva...</p>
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
