
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuotes, Quote } from "@/hooks/use-quotes";
import { Calendar, MapPin, FileCheck, FileText, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";

const getStatusColor = (status: string) => {
  if (status === "pendiente") return "bg-amber-100 text-amber-700";
  if (status === "enviado") return "bg-blue-100 text-blue-700";
  if (status === "pagado" || status === "aceptado") return "bg-green-100 text-green-700";
  if (status === "rechazado") return "bg-gray-100 text-gray-600";
  return "bg-gray-100 text-gray-600";
};

export function QuotesList() {
  const { quotes, isLoading } = useQuotes();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 2 }).map((_, i) => (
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
  if (!quotes || quotes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">Aún no tienes presupuestos.</p>
        <Button onClick={() => navigate("/tours")}>Solicitar Presupuesto</Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {quotes.map((quote: Quote) => (
        <Card key={quote.id}>
          <div className="flex flex-col md:flex-row">
            {/* Imagen tour */}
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
                      {quote.status?.charAt(0).toUpperCase() + quote.status?.slice(1)}
                    </span>
                    {quote.paid && <span className="bg-green-100 text-green-700 rounded px-2 py-1 text-xs font-medium">Pagado</span>}
                  </div>
                  <div className="text-sm text-gray-500 mb-1">
                    Fecha solicitud: {new Date(quote.requested_at).toLocaleDateString()}
                  </div>
                  {/* Respuesta/Nota */}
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
                  {/* Pago - sólo si no está pagado y hay payment_url */}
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
      ))}
    </div>
  );
}

export default QuotesList;
