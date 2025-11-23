import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

interface PaymentVerificationProps {
  quoteId?: string;
  sessionId?: string;
  onPaymentVerified?: () => void;
}

const PaymentVerification: React.FC<PaymentVerificationProps> = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Verificación de Pagos</CardTitle>
        <CardDescription>
          Los pagos ahora se gestionan a través del backend de Laravel. Te avisaremos cuando tengamos novedades.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-start gap-3 text-sm text-gray-700">
        <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5" />
        <p>
          Si necesitas confirmar manualmente un pago o actualizar su estado, contacta al equipo de soporte
          o revisa el panel administrativo.
        </p>
      </CardContent>
    </Card>
  );
};

export default PaymentVerification;
