
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import PlaceholderPage from "@/pages/PlaceholderPage"; // Temporarily using the placeholder

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Descubre Suiza | Tours Privados y Excursiones en Español</title>
        <meta 
          name="description" 
          content="Descubre los mejores tours en Suiza con guías locales expertos. Visita Zúrich, Alpes, Interlaken y más. Tours privados y en grupo con atención personalizada." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <PlaceholderPage />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
