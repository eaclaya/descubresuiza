import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get("booking_id");
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout>
      <Helmet>
        <title>{t('payment.successTitle')} | Descubre Suiza</title>
        <meta name="description" content={t('payment.successDescription')} />
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="bg-white py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-md mx-auto">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('payment.successTitle')}
            </h2>
            <p className="mt-2 text-lg text-gray-500">
              {t('payment.successMessage')}
            </p>
            {bookingId && (
              <p className="mt-4 text-sm text-gray-500">
                {t('payment.bookingId')}: {bookingId}
              </p>
            )}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard">
                <Button className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold">
                  {t('payment.goToDashboard')}
                </Button>
              </Link>
              <Link to="/tours">
                <Button variant="outline" className="w-full sm:w-auto">
                  {t('payment.exploreMoreTours')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </PageLayout>
  );
};

export default PaymentSuccess;
