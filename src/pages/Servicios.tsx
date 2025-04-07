
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesHeader from "@/components/servicios/ServicesHeader";
import ServicesCardGrid from "@/components/servicios/ServicesCardGrid";
import ServicesFeatures from "@/components/servicios/ServicesFeatures";
import ServicesCTA from "@/components/servicios/ServicesCTA";

const Servicios = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Nuestros Servicios | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce todos los servicios que ofrecemos en Descubre Suiza: tours de Zúrich, Alpes Suizos, Appenzell, sesiones fotográficas, traslados y experiencias personalizadas." 
        />
        <link rel="canonical" href="https://descubresuiza.com/servicios" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesHeader />
            <ServicesCardGrid />
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesFeatures />
          </div>
        </section>
        
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Servicios;
