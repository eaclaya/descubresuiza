
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Servicios = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-red-600 mb-4">Nuestros Servicios</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Descubre todos los servicios que ofrecemos para hacer de tu viaje a Suiza una experiencia inolvidable.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder content */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Tours Guiados</h3>
              <p className="text-gray-600">
                Explora los lugares más emblemáticos de Suiza con nuestros guías expertos.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Actividades de Aventura</h3>
              <p className="text-gray-600">
                Vive la adrenalina con nuestras actividades de montaña y deportes al aire libre.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Transporte Privado</h3>
              <p className="text-gray-600">
                Disfruta de la comodidad con nuestro servicio de transporte privado durante tu estancia.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Servicios;
