
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Experiencias = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Experiencias | Descubre Suiza | Momentos únicos en Suiza</title>
        <meta 
          name="description" 
          content="Vive experiencias únicas en Suiza con nuestros tours especiales. Desde degustaciones de chocolates hasta senderismo en los Alpes, descubre momentos memorables." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-28 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">Experiencias Únicas en Suiza</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Experiencia 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg" 
                alt="Experiencia gastronómica en Suiza" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Degustación de Chocolates</h3>
                <p className="text-gray-600 mb-4">
                  Descubre los secretos del chocolate suizo con una degustación guiada por expertos chocolateros.
                </p>
                <Link to="/contacto">
                  <Button className="w-full">Reservar experiencia</Button>
                </Link>
              </div>
            </div>
            
            {/* Experiencia 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg" 
                alt="Senderismo en los Alpes suizos" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Senderismo en los Alpes</h3>
                <p className="text-gray-600 mb-4">
                  Rutas de senderismo adaptadas a todos los niveles con panorámicas impresionantes de los Alpes.
                </p>
                <Link to="/contacto">
                  <Button className="w-full">Reservar experiencia</Button>
                </Link>
              </div>
            </div>
            
            {/* Experiencia 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="/lovable-uploads/2eb2692f-ad71-4f0f-99a0-01bc746517c8.jpg" 
                alt="Tren panorámico en Suiza" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Rutas en Tren Panorámico</h3>
                <p className="text-gray-600 mb-4">
                  Disfruta de los paisajes más espectaculares de Suiza a bordo de trenes panorámicos.
                </p>
                <Link to="/contacto">
                  <Button className="w-full">Reservar experiencia</Button>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6 max-w-3xl mx-auto">
              ¿Buscas algo diferente? Contáctanos para crear una experiencia personalizada según tus intereses.
            </p>
            <Link to="/contacto">
              <Button size="lg">Contactar ahora</Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Experiencias;
