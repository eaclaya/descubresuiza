
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { QuotesList } from "@/components/admin/QuotesList";
import { useAuth } from "@/components/AuthContext";
import { Navigate } from "react-router-dom";

const AdminQuotes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!user || !user.user_metadata?.isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Helmet>
        <title>Gestión de Ofertas | Admin - Descubre Suiza</title>
        <meta name="description" content="Panel de administración para gestionar ofertas personalizadas" />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-10">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <QuotesList />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminQuotes;
