
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, Calendar, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";

interface AdminQuote {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  status: string;
  valid_until?: string;
  payment_url?: string;
  created_at: string;
}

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

export const AdminQuotesList = () => {
  const { user } = useAuth();

  const { data: quotes = [], isLoading } = useQuery({
    queryKey: ['user-admin-quotes', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('admin_quotes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching admin quotes:', error);
        throw error;
      }
      
      return data as AdminQuote[];
    },
    enabled: !!user,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (quotes.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No tienes ofertas personalizadas</p>
          <p className="text-sm text-gray-400">
            Las ofertas personalizadas aparecerán aquí cuando nuestro equipo las cree para ti
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {quotes.map((quote) => (
        <Card key={quote.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <CardTitle className="text-lg">{quote.title}</CardTitle>
              <Badge className={getStatusColor(quote.status)}>
                {getStatusText(quote.status)}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <p className="text-gray-700">{quote.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 font-semibold text-xl text-red-600">
                  <DollarSign className="h-5 w-5" />
                  {(quote.price / 100).toLocaleString()} {quote.currency}
                </span>
                
                {quote.valid_until && (
                  <span className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    Válido hasta: {format(new Date(quote.valid_until), "PPP", { locale: es })}
                  </span>
                )}
              </div>
              
              {quote.payment_url && quote.status === 'sent' && (
                <Button
                  onClick={() => window.open(quote.payment_url, '_blank')}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Pagar Ahora
                </Button>
              )}
            </div>
            
            <div className="text-xs text-gray-500">
              Recibida: {format(new Date(quote.created_at), "PPP 'a las' HH:mm", { locale: es })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
