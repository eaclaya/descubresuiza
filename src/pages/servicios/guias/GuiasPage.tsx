import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import React from "react";

const GuiasPage = () => {
  return (
    <PageLayout>
      <Helmet>
        <title>Guías Expertos | Descubre Suiza</title>
        <meta name="description" content="Conoce a nuestros guías expertos locales especializados en tours por Suiza" />
      </Helmet>

      <main>
        <h1>Guías Expertos</h1>
        <p>Conoce a nuestros guías expertos locales especializados en tours por Suiza</p>
      </main>
      
      <Footer />
    </PageLayout>
  );
};

export default GuiasPage;
