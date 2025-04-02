
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check } from "lucide-react";

const SobreNosotros = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-red-600 mb-4">Sobre Nosotros</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Más de 15 años de experiencia creando viajes inolvidables en los Alpes Suizos.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-semibold mb-6">Nuestra Historia</h2>
              <p className="text-gray-600 mb-4">
                Nacimos en 2008 con la pasión de mostrar la belleza de Suiza a viajeros de habla hispana. 
                Desde entonces, hemos guiado a miles de personas a través de los paisajes más impresionantes 
                de los Alpes Suizos.
              </p>
              <p className="text-gray-600 mb-4">
                Lo que comenzó como un pequeño equipo de guías locales apasionados por su país, ha crecido 
                hasta convertirse en la empresa de referencia para viajeros de España y Latinoamérica que 
                buscan descubrir la magia de Suiza.
              </p>
              
              <h3 className="text-xl font-semibold mt-8 mb-4">Nuestros Valores</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                  <span className="text-gray-600">Excelencia en el servicio y atención personalizada</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                  <span className="text-gray-600">Respeto por la naturaleza y turismo sostenible</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                  <span className="text-gray-600">Pasión por compartir la cultura y tradiciones suizas</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                  <span className="text-gray-600">Innovación constante en nuestras experiencias de viaje</span>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" 
                alt="Equipo de guías" 
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-10 -right-10 bg-red-600 text-white p-8 rounded-lg shadow-xl hidden md:block">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-lg">Años de experiencia</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 mb-16">
            <h2 className="text-3xl font-semibold mb-6 text-center">Nuestro Equipo</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="rounded-full overflow-hidden w-32 h-32 mx-auto mb-4">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" 
                    alt="Carlos Rodríguez" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg">Carlos Rodríguez</h3>
                <p className="text-red-600">Fundador & CEO</p>
              </div>
              
              <div className="text-center">
                <div className="rounded-full overflow-hidden w-32 h-32 mx-auto mb-4">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" 
                    alt="Ana Martínez" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg">Ana Martínez</h3>
                <p className="text-red-600">Directora de Operaciones</p>
              </div>
              
              <div className="text-center">
                <div className="rounded-full overflow-hidden w-32 h-32 mx-auto mb-4">
                  <img 
                    src="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" 
                    alt="David López" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg">David López</h3>
                <p className="text-red-600">Guía Principal</p>
              </div>
              
              <div className="text-center">
                <div className="rounded-full overflow-hidden w-32 h-32 mx-auto mb-4">
                  <img 
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" 
                    alt="María González" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg">María González</h3>
                <p className="text-red-600">Responsable de Marketing</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default SobreNosotros;
