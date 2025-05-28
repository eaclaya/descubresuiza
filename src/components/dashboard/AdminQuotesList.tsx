
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminQuotes, AdminQuote } from "@/hooks/use-admin-quotes";
import { Calendar, Euro, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";

const getStatusColor = (status: string) => {
  if (status === "pending") return "bg-amber-100 text-amber-700";
  if (status === "accepted") return "bg-blue-100 text-blue-700";
  if (status === "paid") return "bg-green-100 text-green-700";
  if (status === "rejected") return "bg-red-100 text-red-700";
  if (status === "expired") return "bg-gray-100 text-gray-600";
  return "bg-gray-100 text-gray-600";
};

const getStatusIcon = (status: string) => {
  if (status === "pending") return <Clock className="w-4 h-4" />;
  if (status === "accepted") return <CheckCircle className="w-4 h-4" />;
  if (status === "paid") return <CheckCircle className="w-4 h-4" />;
  if (status === "rejected") return <AlertTriangle className="w-4 h-4" />;
  if (status === "expired") return <AlertTriangle className="w-4 h-4" />;
  return <Clock className="w-4 h-4" />;
};

export function AdminQuotesList() {
  const { quotes, isLoading, updateQuote } = useAdminQuotes();
  const navigate = useNavigate();

  const handleAcceptQuote = async (quote: AdminQuote) => {
    try {
      // Crear sesión de pago con Stripe
      const response = await fetch('/api/create-admin-quote-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quoteId: quote.id,
          amount: quote.price,
          title: quote.title,
          description: quote.description
        })
      });
      
      const data = await response.json();
      
      if (data.url) {
        // Actualizar la oferta con la URL de pago
        updateQuote.mutate({
          id: quote.id,
          updates: {
            status: 'accepted',
            payment_url: data.url,
            stripe_session_id: data.sessionId
          }
        });
        
        // Abrir Stripe Checkout
        window.open(data.url, '_blank');
      }
    } catch (error) {
      console.error('Error creating payment:', error);
    }
  };

  const handleRejectQuote = (quoteId: string) => {
    updateQuote.mutate({
      id: quoteId,
      updates: { status: 'rejected' }
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <Skeleton className="h-32 w-full" />
          </Card>
        ))}
      </div>
    );
  }

  if (!quotes || quotes.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm">
            <Euro className="mx-auto h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No tienes ofertas personalizadas
            </h3>
            <p className="text-gray-600 mb-4">
              Cuando nuestro equipo prepare una oferta especial para ti, aparecerá aquí.
            </p>
            <Button onClick={() => navigate("/contacto")} className="bg-blue-600 hover:bg-blue-700">
              Solicitar Oferta Personalizada
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Ofertas Personalizadas</h2>
        <div className="text-sm text-gray-500">
          {quotes.length} {quotes.length === 1 ? 'oferta' : 'ofertas'}
        </div>
      </div>

      {quotes.map((quote: AdminQuote) => (
        <Card key={quote.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  {quote.title}
                </CardTitle>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(quote.status)}`}>
                    {getStatusIcon(quote.status)}
                    {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                  </span>
                  {quote.valid_until && (
                    <span className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      Válida hasta: {new Date(quote.valid_until).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-600">
                  {quote.currency} {(quote.price / 100).toLocaleString("es-CH")}
                </div>
                <div className="text-sm text-gray-500">
                  Oferta especial
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-2">Detalles de la oferta:</h4>
              <p className="text-gray-700 leading-relaxed">{quote.description}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {quote.status === 'pending' && (
                <>
                  <Button
                    onClick={() => handleAcceptQuote(quote)}
                    className="bg-green-600 hover:bg-green-700 text-white flex-1"
                    disabled={updateQuote.isPending}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Aceptar y Pagar
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleRejectQuote(quote.id)}
                    className="border-red-200 text-red-600 hover:bg-red-50"
                    disabled={updateQuote.isPending}
                  >
                    Rechazar Oferta
                  </Button>
                </>
              )}
              
              {quote.status === 'accepted' && quote.payment_url && (
                <Button
                  onClick={() => window.open(quote.payment_url!, '_blank')}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Continuar con el Pago
                </Button>
              )}
              
              {quote.status === 'paid' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-green-800 font-medium">¡Pago completado con éxito!</p>
                  <p className="text-green-600 text-sm">Nos pondremos en contacto contigo pronto.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default AdminQuotesList;
