
import React from "react";
import { useAdminQuotes } from "@/hooks/use-admin-quotes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, Clock, CheckCircle, XCircle } from "lucide-react";

export default function AdminQuotesList() {
  const { quotes, isLoading } = useAdminQuotes();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-amber-100 text-amber-700";
      case "accepted": return "bg-blue-100 text-blue-700";
      case "paid": return "bg-green-100 text-green-700";
      case "rejected": return "bg-red-100 text-red-700";
      case "expired": return "bg-gray-100 text-gray-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-4 h-4" />;
      case "accepted": return <CheckCircle className="w-4 h-4" />;
      case "paid": return <CheckCircle className="w-4 h-4" />;
      case "rejected": return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!quotes || quotes.length === 0) {
    return (
      <div className="text-center py-12">
        <Crown className="mx-auto h-16 w-16 text-purple-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No hay ofertas VIP aún</h3>
        <p className="text-gray-500 mb-4">Las ofertas personalizadas de nuestro equipo aparecerán aquí</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <Crown className="h-6 w-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-900">Ofertas VIP Personalizadas</h2>
      </div>
      
      {quotes.map((quote) => (
        <Card key={quote.id} className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-xl text-gray-900">{quote.title}</CardTitle>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={`${getStatusColor(quote.status)} flex items-center gap-1`}>
                    {getStatusIcon(quote.status)}
                    {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {new Date(quote.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">
                  {quote.currency} {(quote.price / 100).toLocaleString()}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">{quote.description}</p>
            {quote.valid_until && (
              <p className="text-sm text-gray-500 mb-4">
                Válida hasta: {new Date(quote.valid_until).toLocaleDateString()}
              </p>
            )}
            
            {quote.status === "pending" && (
              <div className="flex gap-3">
                <Button className="bg-green-600 hover:bg-green-700">
                  Aceptar Oferta
                </Button>
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  Rechazar
                </Button>
              </div>
            )}
            
            {quote.status === "accepted" && quote.payment_url && (
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => window.open(quote.payment_url, '_blank')}
              >
                Proceder al Pago
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
