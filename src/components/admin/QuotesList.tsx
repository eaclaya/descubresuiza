
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdminQuotes, AdminQuote } from "@/hooks/use-admin-quotes";
import { CreateQuoteModal } from "./CreateQuoteModal";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Mail, Phone, User, DollarSign, Clock, Copy, Send, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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
  const [generatingPayment, setGeneratingPayment] = useState<string | null>(null);

  const handleGeneratePayment = async (quote: AdminQuote) => {
    try {
      setGeneratingPayment(quote.id);
      
      const { data, error } = await supabase.functions.invoke('create-admin-quote-payment', {
        body: { quoteId: quote.id }
      });

      if (error) throw error;

      if (data.url) {
        toast.success('Enlace de pago generado exitosamente');
        // La función actualiza automáticamente el estado en la base de datos
        // Refrescar la lista para mostrar los cambios
        window.location.reload();
      }
    } catch (error) {
      console.error("Error generating payment:", error);
      toast.error('Error al generar el enlace de pago');
    } finally {
      setGeneratingPayment(null);
    }
  };

  const handleCopyPaymentLink = async (paymentUrl: string) => {
    try {
      await navigator.clipboard.writeText(paymentUrl);
      toast.success('Enlace copiado al portapapeles');
    } catch (error) {
      toast.error('Error al copiar el enlace');
    }
  };

  const handleSendNotification = async (quote: AdminQuote) => {
    try {
      if (!quote.contact_forms?.email || !quote.contact_forms?.nombre) {
        toast.error('Faltan datos del cliente para enviar la notificación');
        return;
      }

      const { error } = await supabase.functions.invoke('send-quote-notification', {
        body: {
          quoteId: quote.id,
          userEmail: quote.contact_forms.email,
          userName: quote.contact_forms.nombre,
          quoteTitle: quote.title,
          quotePrice: quote.price,
          quoteCurrency: quote.currency,
          paymentUrl: quote.payment_url
        }
      });

      if (error) throw error;

      toast.success('Notificación enviada al cliente');
    } catch (error) {
      console.error("Error sending notification:", error);
      toast.error('Error al enviar la notificación');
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
                
                <div className="flex gap-2 flex-wrap">
                  {quote.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleGeneratePayment(quote)}
                        disabled={generatingPayment === quote.id}
                      >
                        {generatingPayment === quote.id ? 'Generando...' : 'Generar Pago'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateStatus(quote.id, 'sent')}
                      >
                        Marcar como Enviada
                      </Button>
                    </>
                  )}
                  
                  {quote.status === 'sent' && quote.payment_url && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCopyPaymentLink(quote.payment_url!)}
                      >
                        <Copy className="h-4 w-4 mr-1" />
                        Copiar Enlace
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSendNotification(quote)}
                      >
                        <Send className="h-4 w-4 mr-1" />
                        Enviar por Email
                      </Button>
                    </>
                  )}
                  
                  {quote.status === 'sent' && !quote.payment_url && (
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

                  {quote.status === 'paid' && (
                    <div className="flex items-center text-green-600">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Pagado
                    </div>
                  )}
                </div>
              </div>

              {quote.payment_url && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800 mb-2">Enlace de pago generado:</p>
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-white px-2 py-1 rounded border flex-1 truncate">
                      {quote.payment_url}
                    </code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopyPaymentLink(quote.payment_url!)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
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
