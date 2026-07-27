
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Clock, FileDown, Settings, ShoppingBag, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/components/AuthContext';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@/lib/api-client';

interface Order {
  order_number: string;
  customer_name: string;
  customer_email: string;
  total: number;
  currency?: string;
  status?: string;
  payment_status?: string;
  paid_at?: string | null;
  items?: Array<{
    tour?: {
      title?: string;
      featured_image_url?: string | null;
      slug?: string;
    };
    tour_date?: string;
    participants?: number;
  }>;
}

interface AdditionalProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
}

const PAYMENT_POLL_INTERVAL_MS = 3000;
const MAX_PAYMENT_POLLS = 5;

/** Raised when a guest order can't be looked up because we have no email to verify against. */
class EmailVerificationRequiredError extends Error {}

/**
 * `tour_date` arrives as a date-only string (Y-m-d). Passing that straight to `new Date()`
 * parses it as UTC midnight, which shifts the day backwards in negative-offset timezones
 * and adds a phantom time in positive ones. Build it in local time instead.
 */
const parseTourDate = (value: string): Date => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  return new Date(value);
};

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const sessionId = searchParams.get('session_id');
  const [order, setOrder] = useState<Order | null>(null);
  const [additionalProducts, setAdditionalProducts] = useState<AdditionalProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // Stripe confirms the payment through an async webhook, so the order can still read
  // as unpaid for a few seconds after the customer is redirected back here.
  const [pollCount, setPollCount] = useState(0);

  // Held in a ref so the polling refetches keep working after we clear session storage.
  const guestEmailRef = useRef<string | null>(null);

  const isPaid = !!order && (order.payment_status === 'paid' || !!order.paid_at);
  const isAwaitingPayment = !!order && !isPaid;

  const fetchOrder = useCallback(async (): Promise<Order | null> => {
    if (!orderNumber) return null;

    // Coming back from Stripe: ask the server to settle the order against the session
    // rather than waiting on the webhook, which may lag or (in local dev) never arrive.
    // The server verifies with Stripe, so a failure here is never fatal — we simply
    // fall through to reading the order and let the poll pick up the webhook instead.
    if (sessionId) {
      try {
        const confirmed = await apiClient.confirmCheckoutSession<any>(orderNumber, sessionId);
        const confirmedOrder = (confirmed as any)?.data || confirmed;
        if (confirmedOrder) return confirmedOrder;
      } catch (err) {
        console.warn('Could not confirm the checkout session, falling back to polling:', err);
      }
    }

    if (user) {
      // Authenticated user - use regular order endpoint
      const response = await apiClient.getOrder<any>(orderNumber);
      return (response as any)?.data || response || null;
    }

    // Guest user - try to get email from the ref, sessionStorage or URL params
    const guestEmail =
      guestEmailRef.current ||
      sessionStorage.getItem('guest_order_email') ||
      searchParams.get('email');

    if (guestEmail) {
      // Keep the email for subsequent polls, but don't leave it sitting in session storage
      guestEmailRef.current = guestEmail;
      sessionStorage.removeItem('guest_order_email');

      const response = await apiClient.getGuestOrder<any>(orderNumber, guestEmail);
      return (response as any)?.data || response || null;
    }

    // No email available, try regular endpoint (will fail for guest orders)
    try {
      const response = await apiClient.getOrder<any>(orderNumber);
      return (response as any)?.data || response || null;
    } catch (err) {
      throw new EmailVerificationRequiredError();
    }
  }, [orderNumber, user, searchParams, sessionId]);

  // Initial load
  useEffect(() => {
    if (!orderNumber && !sessionId) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    const loadOrder = async () => {
      if (!orderNumber) {
        toast({
          variant: "destructive",
          title: t('common.error'),
          description: t('payment.orderNotFound'),
        });
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const orderData = await fetchOrder();
        if (cancelled) return;

        if (!orderData) {
          toast({
            variant: "destructive",
            title: t('common.error'),
            description: t('payment.orderNotFound'),
          });
          return;
        }

        setOrder(orderData);

        const customerName = user?.name || orderData.customer_name;
        const paid = orderData.payment_status === 'paid' || !!orderData.paid_at;

        if (customerName && paid) {
          toast({
            title: t('payment.thanksForBooking', { name: customerName }),
            description: t('payment.bookingConfirmedToast'),
          });
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Error al cargar los detalles de la reserva:", err);
        toast({
          variant: "destructive",
          title: t('common.error'),
          description: err instanceof EmailVerificationRequiredError
            ? t('payment.verifyEmailRequired')
            : t('payment.loadError'),
        });
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    loadOrder();

    return () => {
      cancelled = true;
    };
  }, [orderNumber, sessionId, toast, user, t, fetchOrder]);

  // Poll for the payment webhook to land, then stop.
  useEffect(() => {
    if (!isAwaitingPayment || pollCount >= MAX_PAYMENT_POLLS) return;

    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        const orderData = await fetchOrder();
        if (cancelled || !orderData) return;

        setOrder(orderData);

        if (orderData.payment_status === 'paid' || orderData.paid_at) {
          const customerName = user?.name || orderData.customer_name;
          if (customerName) {
            toast({
              title: t('payment.thanksForBooking', { name: customerName }),
              description: t('payment.bookingConfirmedToast'),
            });
          }
        }
      } catch (err) {
        console.error("Error al comprobar el estado del pago:", err);
      } finally {
        if (!cancelled) setPollCount((count) => count + 1);
      }
    }, PAYMENT_POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [isAwaitingPayment, pollCount, fetchOrder, toast, user, t]);

  const addToCalendar = () => {
    if (!order) return;

    const firstItem = order.items?.[0];
    const eventTitle = `Tour: ${firstItem?.tour?.title || 'Descubre Suiza'}`;
    const startDate = firstItem?.tour_date ? parseTourDate(firstItem.tour_date) : new Date();
    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // Asumimos 4 horas de duración
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate.toISOString().replace(/[-:]/g, '').replace(/\.\d\d\d/g, '')}/${endDate.toISOString().replace(/[-:]/g, '').replace(/\.\d\d\d/g, '')}&details=${encodeURIComponent(`Reserva confirmada para ${order.customer_name}`)}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  const formatDate = (dateString: string) => {
    return parseTourDate(dateString).toLocaleDateString(
      i18n.language?.startsWith('en') ? 'en-GB' : 'es-ES',
      {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }
    );
  };

  const shareReservation = async () => {
    if (!order) return;
    
    try {
      const firstItem = order.items?.[0];
      if (navigator.share) {
        await navigator.share({
          title: `Mi reserva con Descubre Suiza: ${firstItem?.tour?.title || 'Tour'}`,
          text: `¡He reservado un tour con Descubre Suiza! Fecha: ${firstItem?.tour_date ? formatDate(firstItem.tour_date) : ''}`,
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        toast({
          title: t('payment.linkCopied'),
          description: t('payment.linkCopiedDescription'),
        });
      }
    } catch (error) {
      console.error("Error compartiendo la reserva:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      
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
                    {isPaid ? (
                      <>
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                          {t('payment.bookingConfirmed')}
                        </h1>
                        <p className="text-gray-600">
                          {t('payment.confirmationEmailSent')}
                        </p>
                      </>
                    ) : (
                      <>
                        <Clock className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                          {t('payment.paymentProcessing')}
                        </h1>
                        <p className="text-gray-600">
                          {pollCount < MAX_PAYMENT_POLLS
                            ? t('payment.paymentProcessingDescription')
                            : t('payment.paymentProcessingTimeout')}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">{t('payment.bookingDetails')}</h2>
                    <div className="space-y-3">
                      <p><strong>{t('payment.tour')}:</strong> {order.items?.[0]?.tour?.title || 'Tour personalizado'}</p>
                      <p><strong>{t('payment.date')}:</strong> {order.items?.[0]?.tour_date ? formatDate(order.items?.[0]?.tour_date) : t('payment.loadingOrder')}</p>
                      <p><strong>{t('payment.people')}:</strong> {order.items?.[0]?.participants || 1}</p>
                      <p><strong>{isPaid ? t('payment.totalPaid') : t('payment.totalDue')}:</strong> {order.currency || 'CHF'} {order.total?.toFixed ? order.total.toFixed(2) : order.total}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center mt-6">
                    {isPaid && (
                      <>
                        <Button onClick={addToCalendar} variant="outline">
                          <Calendar className="w-4 h-4 mr-2" />
                          {t('payment.addToCalendar')}
                        </Button>
                        <Button onClick={shareReservation} variant="outline">
                          <Share2 className="w-4 h-4 mr-2" />
                          {t('payment.shareBooking')}
                        </Button>
                      </>
                    )}
                    {user ? (
                      <Button onClick={() => navigate('/dashboard')} variant="default" className="bg-red-600 hover:bg-red-700">
                        <Settings className="w-4 h-4 mr-2" />
                        {t('payment.manageBooking')}
                      </Button>
                    ) : (
                      <Button onClick={() => navigate('/order-lookup')} variant="default" className="bg-red-600 hover:bg-red-700">
                        <Settings className="w-4 h-4 mr-2" />
                        {t('payment.viewOrder')}
                      </Button>
                    )}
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
