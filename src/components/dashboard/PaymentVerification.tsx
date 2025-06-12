
import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle, Clock, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PaymentData {
  id: string;
  tour_name: string;
  stripe_session_id: string | null;
  status: string;
  amount: number;
  created_at: string;
  updated_at: string;
  customer_name?: string | null;
}

interface PaymentVerificationProps {
  quoteId?: string;
  sessionId?: string;
  onPaymentVerified?: () => void;
}

const PaymentVerification: React.FC<PaymentVerificationProps> = ({ 
  quoteId, 
  sessionId, 
  onPaymentVerified 
}) => {
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('id, tour_name, stripe_session_id, status, amount, created_at, updated_at, customer_name')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPayments(data || []);
    } catch (error) {
      console.error('Error fetching payments:', error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los pagos",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const verifyPayment = async (orderId: string) => {
    try {
      // Buscar la orden para obtener el stripe_session_id
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .select('stripe_session_id')
        .eq('id', orderId)
        .single();

      if (orderError || !order?.stripe_session_id) {
        throw new Error('No se encontró la sesión de Stripe para esta orden');
      }

      // Llamar a la función de Supabase para verificar el pago
      const { data, error } = await supabase.functions.invoke('verify-payment-status', {
        body: { 
          quoteId: orderId,
          sessionId: order.stripe_session_id 
        }
      });

      if (error) throw error;

      toast({
        title: "Verificación completada",
        description: "El estado del pago ha sido verificado",
      });

      // Recargar los pagos
      fetchPayments();
      
      // Llamar al callback si existe
      if (onPaymentVerified) {
        onPaymentVerified();
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      toast({
        title: "Error",
        description: "No se pudo verificar el pago",
        variant: "destructive"
      });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'failed':
      case 'cancelled':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <CreditCard className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: 'default',
      completed: 'default',
      pending: 'secondary',
      failed: 'destructive',
      cancelled: 'outline'
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || 'outline'}>
        {status}
      </Badge>
    );
  };

  const formatAmount = (amount: number) => {
    return (amount / 100).toFixed(2); // Convertir de centavos a francos
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Verificación de Pagos</CardTitle>
          <CardDescription>Cargando información de pagos...</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verificación de Pagos</CardTitle>
        <CardDescription>
          Monitorea y verifica el estado de los pagos realizados
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {payments.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No hay pagos registrados
            </p>
          ) : (
            payments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  {getStatusIcon(payment.status)}
                  <div>
                    <p className="font-medium">{payment.tour_name}</p>
                    {payment.customer_name && (
                      <p className="text-sm text-gray-500">{payment.customer_name}</p>
                    )}
                    <p className="text-sm text-gray-600">
                      {new Date(payment.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="font-medium">CHF {formatAmount(payment.amount)}</p>
                    {getStatusBadge(payment.status)}
                  </div>
                  {payment.status === 'pending' && payment.stripe_session_id && (
                    <Button
                      size="sm"
                      onClick={() => verifyPayment(payment.id)}
                      variant="outline"
                    >
                      Verificar
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PaymentVerification;
