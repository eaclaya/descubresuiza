
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Loader2, XCircle, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface PaymentVerificationProps {
  quoteId: string;
  sessionId?: string;
  onPaymentVerified?: () => void;
}

export const PaymentVerification: React.FC<PaymentVerificationProps> = ({
  quoteId,
  sessionId,
  onPaymentVerified
}) => {
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'verifying' | 'paid' | 'pending' | 'failed'>('idle');
  const [isManualCheck, setIsManualCheck] = useState(false);

  const verifyPayment = async (manual = false) => {
    try {
      setIsManualCheck(manual);
      setVerificationStatus('verifying');

      const { data, error } = await supabase.functions.invoke('verify-payment-status', {
        body: { quoteId, sessionId }
      });

      if (error) throw error;

      if (data.status === 'paid') {
        setVerificationStatus('paid');
        toast.success('¡Pago verificado exitosamente!');
        onPaymentVerified?.();
      } else {
        setVerificationStatus('pending');
        if (manual) {
          toast.info(`Estado del pago: ${data.status}`);
        }
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      setVerificationStatus('failed');
      toast.error('Error al verificar el pago');
    }
  };

  // Auto-verify on component mount if sessionId is provided (coming back from Stripe)
  useEffect(() => {
    if (sessionId && verificationStatus === 'idle') {
      verifyPayment(false);
    }
  }, [sessionId, quoteId]);

  if (verificationStatus === 'idle') {
    return null;
  }

  return (
    <Card className="border-blue-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardTitle className="flex items-center gap-2">
          {verificationStatus === 'verifying' && <Loader2 className="h-5 w-5 animate-spin text-blue-600" />}
          {verificationStatus === 'paid' && <CheckCircle className="h-5 w-5 text-green-600" />}
          {verificationStatus === 'pending' && <RefreshCw className="h-5 w-5 text-blue-600" />}
          {verificationStatus === 'failed' && <XCircle className="h-5 w-5 text-red-600" />}
          
          Verificación de Pago
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {verificationStatus === 'verifying' && (
          <div className="text-center animate-pulse">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
            <p className="text-gray-600 mb-2 font-medium">Verificando estado del pago...</p>
            <p className="text-sm text-gray-500">Esto puede tomar unos segundos</p>
          </div>
        )}

        {verificationStatus === 'paid' && (
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-green-600 font-bold text-lg mb-2">¡Pago procesado exitosamente!</p>
            <p className="text-sm text-gray-600">Tu oferta ha sido marcada como pagada y recibirás una confirmación por email.</p>
          </div>
        )}

        {verificationStatus === 'pending' && (
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <RefreshCw className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-blue-600 font-medium text-lg mb-2">Pago en proceso</p>
            <p className="text-sm text-gray-600 mb-4">
              El pago está siendo procesado. Puedes verificar nuevamente en unos minutos.
            </p>
            <Button 
              variant="outline" 
              onClick={() => verifyPayment(true)}
              disabled={verificationStatus === 'verifying'}
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Verificar Nuevamente
            </Button>
          </div>
        )}

        {verificationStatus === 'failed' && (
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-red-600 font-medium text-lg mb-2">Error en la verificación</p>
            <p className="text-sm text-gray-600 mb-4">
              No se pudo verificar el estado del pago. Por favor, contacta con nuestro soporte si el problema persiste.
            </p>
            <Button 
              variant="outline" 
              onClick={() => verifyPayment(true)}
              className="border-red-600 text-red-600 hover:bg-red-50"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Intentar Nuevamente
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
