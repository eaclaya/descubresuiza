
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuotes, Quote } from "@/hooks/use-quotes";
import { useAdminQuotesForUser, UserAdminQuote } from "@/hooks/useAdminQuotesForUser";
import { Calendar, MapPin, FileCheck, FileText, Clock, DollarSign, Gift } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const getStatusColor = (status: string) => {
  if (status === "pendiente" || status === "pending") return "bg-amber-100 text-amber-700";
  if (status === "enviado" || status === "sent") return "bg-blue-100 text-blue-700";
  if (status === "pagado" || status === "paid" || status === "aceptado") return "bg-green-100 text-green-700";
  if (status === "rechazado" || status === "rejected") return "bg-gray-100 text-gray-600";
  if (status === "expired") return "bg-red-100 text-red-700";
  return "bg-gray-100 text-gray-600";
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'pending': return 'Pendiente';
    case 'sent': return 'Enviada';
    case 'accepted': return 'Aceptada';
    case 'rejected': return 'Rechazada';
    case 'paid': return 'Pagada';
    case 'expired': return 'Expirada';
    case 'pendiente': return 'Pendiente';
    case 'enviado': return 'Enviado';
    case 'pagado': return 'Pagado';
    case 'aceptado': return 'Aceptado';
    default: return status?.charAt(0).toUpperCase() + status?.slice(1);
  }
};

const AdminQuoteCard = ({ quote }: { quote: UserAdminQuote }) => (
  <Card className="border-l-4 border-l-red-500">
    <div className="flex flex-col">
      <CardContent className="pt-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Gift className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-lg text-red-800">Oferta Personalizada</h3>
            </div>
            <h4 className="font-semibold text-lg mb-2">{quote.title}</h4>
            <p className="text-gray-600 mb-3">{quote.description}</p>
            
            <div className="flex flex-wrap gap-2 items-center mb-3">
              <Badge className={getStatusColor(quote.status)}>
                {getStatusText(quote.status)}
              </Badge>
              {quote.status === 'paid' && (
                <Badge className="bg-green-100 text-green-700">
                  ✓ Pagado
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                Creada: {format(new Date(quote.created_at), "dd/MM/yyyy", { locale: es })}
              </span>
              {quote.valid_until && (
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  Válida hasta: {format(new Date(quote.valid_until), "dd/MM/yyyy", { locale: es })}
                </span>
              )}
            </div>

            <div className="font-bold text-xl text-red-600 mb-2">
              <DollarSign className="inline w-5 h-5" />
              {(quote.price / 100).toLocaleString("es-CH")} {quote.currency}
            </div>
          </div>

          <div className="flex flex-col gap-2 md:ml-6">
            {quote.status === 'sent' && quote.payment_url && (
              <Button
                size="sm"
                className="bg-green-600 text-white hover:bg-green-700"
                onClick={() => window.open(quote.payment_url as string, '_blank')}
              >
                Pagar con Stripe
              </Button>
            )}
            {quote.status === 'paid' && (
              <div className="text-center text-green-600 font-medium">
                ✓ Pago Completado
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </div>
  </Card>
);

const RegularQuoteCard = ({ quote }: { quote: Quote }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="flex flex-col md:flex-row">
        {quote.tour?.image_url && (
          <div className="w-full md:w-1/4 h-32 md:h-auto">
            <img
              src={quote.tour.image_url}
              alt={quote.tour.title}
              className="w-full h-full object-cover rounded-l"
            />
          </div>
        )}
        <CardContent className={`${quote.tour?.image_url ? 'md:w-3/4' : 'w-full'} flex-1`}>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div>
              <h3 className="font-bold text-lg">{quote.tour?.title || "Tour"}</h3>
              <div className="flex flex-wrap gap-2 items-center text-sm text-gray-600 mt-1 mb-2">
                {quote.tour?.location && (
                  <span className="flex items-center mr-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {quote.tour.location}
                  </span>
                )}
                {quote.tour?.duration && (
                  <span className="flex items-center mr-2">
                    <Clock className="w-4 h-4 mr-1" />
                    {quote.tour.duration}
                  </span>
                )}
              </div>
              <div className="flex gap-2 mb-1">
                <span className={`rounded px-3 py-1 text-xs font-medium ${getStatusColor(quote.status)}`}>
                  {getStatusText(quote.status)}
                </span>
                {quote.paid && <span className="bg-green-100 text-green-700 rounded px-2 py-1 text-xs font-medium">Pagado</span>}
              </div>
              <div className="text-sm text-gray-500 mb-1">
                Fecha solicitud: {new Date(quote.requested_at).toLocaleDateString()}
              </div>
              {quote.response && (
                <div className="border border-dashed rounded p-2 text-gray-800 my-2">
                  <FileText className="inline w-4 h-4 mr-1" />
                  {quote.response}
                </div>
              )}
              {quote.price !== null && (
                <div className="font-bold text-lg mb-0.5">CHF {quote.price.toLocaleString("es-CH")}</div>
              )}
            </div>
            <div className="flex flex-col gap-2 mt-3 md:mt-0 md:ml-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quote.tour?.id && navigate(`/tours/${quote.tour.id}`)}
              >
                Ver Tour
              </Button>
              {!quote.paid && quote.payment_url && (
                <Button
                  size="sm"
                  className="bg-green-600 text-white hover:bg-green-700"
                  onClick={() => window.open(quote.payment_url as string, '_blank')}
                >
                  Pagar con Stripe
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export function QuotesList() {
  const { quotes, isLoading: quotesLoading } = useQuotes();
  const { adminQuotes, isLoading: adminQuotesLoading } = useAdminQuotesForUser();
  const navigate = useNavigate();

  const isLoading = quotesLoading || adminQuotesLoading;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <Skeleton className="h-20 w-full" />
            <CardContent className="space-y-2 py-5">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-2/4" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const hasQuotes = quotes && quotes.length > 0;
  const hasAdminQuotes = adminQuotes && adminQuotes.length > 0;

  if (!hasQuotes && !hasAdminQuotes) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">Aún no tienes presupuestos ni ofertas personalizadas.</p>
        <Button onClick={() => navigate("/tours")}>Solicitar Presupuesto</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Ofertas Personalizadas */}
      {hasAdminQuotes && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Gift className="w-5 h-5 mr-2 text-red-600" />
            Ofertas Personalizadas ({adminQuotes.length})
          </h3>
          <div className="space-y-4">
            {adminQuotes.map((quote) => (
              <AdminQuoteCard key={quote.id} quote={quote} />
            ))}
          </div>
        </div>
      )}

      {/* Presupuestos Regulares */}
      {hasQuotes && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            Solicitudes de Presupuesto ({quotes.length})
          </h3>
          <div className="space-y-4">
            {quotes.map((quote: Quote) => (
              <RegularQuoteCard key={quote.id} quote={quote} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuotesList;
