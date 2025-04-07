
import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlaceholderPage from "@/pages/PlaceholderPage"; // Temporarily using the placeholder

interface TourDetailProps {
  tourId?: string;
}

const TourDetail = ({ tourId }: TourDetailProps) => {
  const params = useParams();
  const id = tourId || params.id || "";
  
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Detalles del Tour | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Información detallada sobre nuestros tours por Suiza. Itinerarios, precios, inclusiones y más." 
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

export default TourDetail;
