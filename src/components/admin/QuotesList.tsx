
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdminQuotes, AdminQuote } from "@/hooks/use-admin-quotes";
import { CreateQuoteModal } from "./CreateQuoteModal";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Mail, Phone, User, DollarSign, Clock } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'sent': return 'bg-blue-100 text-blue-800';
    case 'accepted': return 'bg-green-100 text-green-800';
    case 'rejected': return 'bg-red-100 text-red-800';
    case 'paid': return 'bg-green-100 text-green-800';
    case 'expired': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'pending': return 'Pendiente';
    case 'sent': return 'Enviada';
    case 'accepted': return 'Aceptada';
    case 'rejected': return 'Rechazada';
    case 'paid': return 'Pagada';
    case 'expired': return 'Expirada';
    default: return status;
  }
};

export const QuotesList = () => {
  const { quotes, isLoading, updateQuote } = useAdminQuotes();
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const handleGeneratePayment = async (quote: AdminQuote) => {
    try {
      // Llamar al edge function para generar el enlace de pago
      // Esto se implementará en la siguiente fase
      console.log("Generating payment for quote:", quote.id);
    } catch (error) {
      console.error("Error generating payment:", error);
    }
  };

  const handleUpdateStatus = (quoteId: string, newStatus: AdminQuote['status']) => {
    updateQuote({ id: quoteId, updates: { status: newStatus } });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Ofertas Personalizadas</h2>
        <Button onClick={() => setCreateModalOpen(true)}>
          Nueva Oferta
        </Button>
      </div>

      <div className="space-y-4">
        {quotes.map((quote) => (
          <Card key={quote.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{quote.title}</CardTitle>
                  {quote.contact_forms && (
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {quote.contact_forms.nombre}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        {quote.contact_forms.email}
                      </span>
                      {quote.contact_forms.telefono && (
                        <span className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          {quote.contact_forms.telefono}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <Badge className={getStatusColor(quote.status)}>
                  {getStatusText(quote.status)}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-gray-700">{quote.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 font-semibold text-lg">
                    <DollarSign className="h-5 w-5" />
                    {(quote.price / 100).toLocaleString()} {quote.currency}
                  </span>
                  
                  {quote.valid_until && (
                    <span className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      Válido hasta: {format(new Date(quote.valid_until), "PPP", { locale: es })}
                    </span>
                  )}
                </div>
                
                <div className="flex gap-2">
                  {quote.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleUpdateStatus(quote.id, 'sent')}
                      >
                        Marcar como Enviada
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleGeneratePayment(quote)}
                      >
                        Generar Pago
                      </Button>
                    </>
                  )}
                  
                  {quote.status === 'sent' && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateStatus(quote.id, 'accepted')}
                      >
                        Aceptada
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateStatus(quote.id, 'rejected')}
                      >
                        Rechazada
                      </Button>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="text-xs text-gray-500">
                Creada: {format(new Date(quote.created_at), "PPP 'a las' HH:mm", { locale: es })}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {quotes.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-gray-500 mb-4">No hay ofertas creadas aún</p>
              <Button onClick={() => setCreateModalOpen(true)}>
                Crear Primera Oferta
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <CreateQuoteModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
      />
    </div>
  );
};
