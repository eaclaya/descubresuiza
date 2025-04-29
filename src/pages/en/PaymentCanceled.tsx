
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Helmet } from "react-helmet-async";

export default function PaymentCanceled() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <html lang="en" />
        <title>Payment Canceled | Discover Switzerland</title>
        <meta name="description" content="Your payment process has been canceled. Your cart has been saved if you wish to complete the purchase later." />
        <link rel="canonical" href="https://descubresuiza.com/en/payment-canceled" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/pago-cancelado" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/payment-canceled" />
      </Helmet>
      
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
              Payment canceled
            </h1>
            <p className="text-gray-600 mb-6">
              You've canceled the payment process. Your cart is saved if you'd like to complete your purchase later.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/en/cart')}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
              >
                Return to cart
              </Button>
              <Button
                onClick={() => navigate('/en/tours')}
                variant="outline"
                className="w-full sm:w-auto"
              >
                Continue exploring
              </Button>
            </div>
          </Card>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
