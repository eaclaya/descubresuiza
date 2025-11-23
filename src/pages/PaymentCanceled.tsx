
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

export default function PaymentCanceled() {
  const navigate = useNavigate();
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-2xl mx-auto p-8 text-center">
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {t('payment.paymentCancelled')}
            </h1>
            <p className="text-gray-600 mb-2">
              {t('payment.paymentCancelledDescription')}
            </p>
            {orderNumber && (
              <p className="text-sm text-gray-500 mb-6">
                {t('payment.orderNumber')}: {orderNumber}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
              <Button
                onClick={() => navigate('/carrito')}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
              >
                {t('payment.backToCart')}
              </Button>
              <Button
                onClick={() => navigate('/tours')}
                variant="outline"
                className="w-full sm:w-auto"
              >
                {t('payment.continueBrowsing')}
              </Button>
            </div>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
