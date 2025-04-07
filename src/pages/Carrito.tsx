
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlaceholderPage from "@/pages/PlaceholderPage"; // Temporarily using the placeholder

const Carrito = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Carrito de Compras | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Revisa y finaliza la reserva de tus tours en Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <PlaceholderPage />
      </main>
      
      <Footer />
    </div>
  );
};

export default Carrito;
