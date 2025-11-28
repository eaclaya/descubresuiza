import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Mail, FileText, AlertCircle, CheckCircle, Calendar, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { apiClient } from '@/lib/api-client';

interface Order {
  order_number: string;
  customer_name: string;
  customer_email: string;
  total: number;
  currency?: string;
  status?: string;
  payment_status?: string;
  stripe_payment_link?: string;
  items?: Array<{
    tour?: {
      title?: string;
      featured_image_url?: string | null;
      slug?: string;
    };
    tour_date?: string;
    participants?: number;
    adults?: number;
    children?: number;
    subtotal?: number;
  }>;
}

export default function OrderLookup() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOrder(null);

    if (!orderNumber.trim() || !email.trim()) {
      setError('Por favor, introduce el número de pedido y tu email.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Por favor, introduce un email válido.');
      return;
    }

    try {
      setIsLoading(true);
      const response = await apiClient.getGuestOrder<any>(orderNumber.trim(), email.trim());
      const orderData = (response as any)?.data || response;

      if (!orderData) {
        setError('No se encontró ningún pedido con estos datos. Verifica que el número de pedido y el email sean correctos.');
        return;
      }

      setOrder(orderData as Order);
      toast({
        title: 'Pedido encontrado',
        description: `Pedido ${orderData.order_number} encontrado correctamente.`,
      });
    } catch (err: any) {
      console.error('Error fetching order:', err);
      setError(err?.message || 'No se encontró ningún pedido con estos datos. Verifica que el número de pedido y el email sean correctos.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusBadge = (status?: string) => {
    const statusMap: Record<string, { label: string; color: string }> = {
      pending: { label: 'Pendiente', color: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'Aprobado', color: 'bg-blue-100 text-blue-800' },
      paid: { label: 'Pagado', color: 'bg-green-100 text-green-800' },
      completed: { label: 'Completado', color: 'bg-green-100 text-green-800' },
      cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-800' },
      denied: { label: 'Denegado', color: 'bg-red-100 text-red-800' },
    };
    const statusInfo = statusMap[status || 'pending'] || statusMap.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
        {statusInfo.label}
      </span>
    );
  };

  const getPaymentStatusBadge = (paymentStatus?: string) => {
    const statusMap: Record<string, { label: string; color: string }> = {
      pending: { label: 'Pago pendiente', color: 'bg-yellow-100 text-yellow-800' },
      paid: { label: 'Pagado', color: 'bg-green-100 text-green-800' },
      failed: { label: 'Pago fallido', color: 'bg-red-100 text-red-800' },
      refunded: { label: 'Reembolsado', color: 'bg-gray-100 text-gray-800' },
    };
    const statusInfo = statusMap[paymentStatus || 'pending'] || statusMap.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
        {statusInfo.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">
            Consultar mi pedido
          </h1>

          {!order ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Buscar pedido
                </CardTitle>
                <CardDescription>
                  Introduce el número de pedido y el email que usaste para hacer la reserva.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="order-number">Número de pedido</Label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="order-number"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}
                        placeholder="Ej: ORD-20241128-XXXXX"
                        className="pl-10"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Lo encontrarás en el email de confirmación que te enviamos.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lookup-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="lookup-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Buscando...' : 'Buscar pedido'}
                  </Button>
                </form>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-sm mb-2">¿No encuentras tu pedido?</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Si tienes problemas para encontrar tu pedido, puedes contactar con nuestro equipo de soporte.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => navigate('/contacto')}>
                    Contactar soporte
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Pedido encontrado
                    </CardTitle>
                    <CardDescription>
                      Pedido #{order.order_number}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(order.status)}
                    {getPaymentStatusBadge(order.payment_status)}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                  <h3 className="font-semibold">Detalles del cliente</h3>
                  <p><strong>Nombre:</strong> {order.customer_name}</p>
                  <p><strong>Email:</strong> {order.customer_email}</p>
                </div>

                {order.items && order.items.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold">Tours reservados</h3>
                    {order.items.map((item, index) => (
                      <div key={index} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start gap-4">
                          {item.tour?.featured_image_url && (
                            <img
                              src={item.tour.featured_image_url}
                              alt={item.tour.title || 'Tour'}
                              className="w-20 h-20 object-cover rounded"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/placeholder.svg';
                              }}
                            />
                          )}
                          <div className="flex-1">
                            <h4 className="font-medium">{item.tour?.title || 'Tour'}</h4>
                            {item.tour_date && (
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {formatDate(item.tour_date)}
                              </p>
                            )}
                            <p className="text-sm text-gray-600">
                              {item.adults || item.participants || 1} adultos
                              {item.children ? `, ${item.children} niños` : ''}
                            </p>
                            {item.subtotal && (
                              <p className="font-medium mt-1">
                                CHF {item.subtotal.toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total</span>
                    <span>{order.currency || 'CHF'} {order.total?.toFixed ? order.total.toFixed(2) : order.total}</span>
                  </div>
                </div>

                {order.stripe_payment_link && order.payment_status !== 'paid' && (
                  <Alert className="bg-amber-50 border-amber-200">
                    <CreditCard className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      Tu pedido está pendiente de pago. Haz clic en el botón para completar el pago.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex flex-wrap gap-3">
                  {order.stripe_payment_link && order.payment_status !== 'paid' && (
                    <Button
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => window.location.href = order.stripe_payment_link!}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pagar ahora
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => setOrder(null)}>
                    Buscar otro pedido
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/contacto')}>
                    Contactar soporte
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
