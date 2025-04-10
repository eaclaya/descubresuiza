
import React from "react";
import { Helmet } from "react-helmet-async";
import Flota from "../Flota";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const FlotaPage = () => {
  return (
    <>
      <Helmet>
        <title>Nuestra Flota de Vehículos | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce nuestra exclusiva flota de vehículos para tus recorridos por Suiza. Vehículos de lujo, confortables y seguros para todas tus excursiones."
        />
      </Helmet>
      
      <Header />
      <Flota />
      <Footer />
    </>
  );
};

export default FlotaPage;
