
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Plus, Mail, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAdminQuotes } from "@/hooks/use-admin-quotes";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import CreateQuoteModal from "@/components/admin/CreateQuoteModal";

const AdminQuotes = () => {
  const navigate = useNavigate();
  const { quotes, isLoading } = useAdminQuotes();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Obtener formularios de contacto para crear ofertas
  const { data: contactForms } = useQuery({
    queryKey: ["contact-forms-admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_forms")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  const getStatusColor = (status: string) => {
    if (status === "pending") return "bg-amber-100 text-amber-700";
    if (status === "accepted") return "bg-blue-100 text-blue-700";
    if (status === "paid") return "bg-green-100 text-green-700";
    if (status === "rejected") return "bg-red-100 text-red-700";
    if (status === "expired") return "bg-gray-100 text-gray-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Helmet>
        <title>Gestión de Ofertas | Admin - Descubre Suiza</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate("/admin")}
                className="group"
              >
                <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Volver al Admin
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Gestión de Ofertas</h1>
                <p className="text-gray-600">Administra las ofertas personalizadas para clientes</p>
              </div>
            </div>
            
            <Button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              <Plus className="mr-2 h-4 w-4" />
              Nueva Oferta
            </Button>
          </div>

          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-blue-600">
                  {quotes?.filter(q => q.status === 'pending').length || 0}
                </div>
                <div className="text-sm text-gray-600">Pendientes</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-green-600">
                  {quotes?.filter(q => q.status === 'paid').length || 0}
                </div>
                <div className="text-sm text-gray-600">Pagadas</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-amber-600">
                  {quotes?.filter(q => q.status === 'accepted').length || 0}
                </div>
                <div className="text-sm text-gray-600">Aceptadas</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-gray-600">
                  {quotes?.length || 0}
                </div>
                <div className="text-sm text-gray-600">Total Ofertas</div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de ofertas */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-8">Cargando ofertas...</div>
            ) : quotes && quotes.length > 0 ? (
              quotes.map((quote) => (
                <Card key={quote.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{quote.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(quote.status)}`}>
                            {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                          </span>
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
                      <p className="text-sm text-gray-500">
                        Válida hasta: {new Date(quote.valid_until).toLocaleDateString()}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-500">No hay ofertas creadas aún</div>
                <Button 
                  onClick={() => setIsCreateModalOpen(true)}
                  className="mt-4 bg-red-600 hover:bg-red-700"
                >
                  Crear Primera Oferta
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
      
      <CreateQuoteModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        contactForms={contactForms || []}
      />
    </div>
  );
};

export default AdminQuotes;
