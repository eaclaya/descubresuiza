import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";

const TerminosCondiciones = () => {
  return (
    <PageLayout>
      <Helmet>
        <title>Términos y Condiciones | Descubre Suiza</title>
        <meta name="description" content="Términos y condiciones de uso de los servicios de Descubre Suiza. Lee nuestras políticas antes de reservar." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      
      <Footer />
    </PageLayout>
  );
};

export default TerminosCondiciones;
