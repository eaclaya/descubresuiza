
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlaceholderPage from "@/pages/PlaceholderPage"; // Temporarily using the placeholder

const Tours = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tours en Suiza | Explora Alpes, Zúrich y más | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora nuestra selección de tours exclusivos por Suiza. Tours a los Alpes Suizos, Zúrich, Interlaken, Lucerna y más destinos emblemáticos." 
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

export default Tours;
