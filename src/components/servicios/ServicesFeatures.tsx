
import React from "react";
import { Clock, Globe, HeartHandshake, CreditCard } from "lucide-react";

const ServicesFeatures: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-6">¿Por qué elegir nuestros servicios?</h2>
        <p className="text-gray-600 mb-8">
          En Descubre Suiza, nos enorgullece ofrecer más que simples tours; creamos experiencias memorables que conectan a nuestros clientes con la cultura, la naturaleza y la historia de Suiza. Con un 95% de satisfacción entre nuestros clientes, trabajamos día a día para superar las expectativas.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">15+ años de experiencia</h3>
              <p className="text-sm text-gray-600">
                Más de una década creando experiencias inolvidables.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Conocimiento local</h3>
              <p className="text-sm text-gray-600">
                Guías expertos con profundo conocimiento de Suiza.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Atención personalizada</h3>
              <p className="text-sm text-gray-600">
                Servicio adaptado a tus preferencias y necesidades.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Pago seguro</h3>
              <p className="text-sm text-gray-600">
                Transacciones seguras y política de cancelación flexible.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative">
        <div className="rounded-2xl overflow-hidden shadow-md">
          <img 
            src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Paisaje suizo con montañas" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 w-1/2 rounded-lg overflow-hidden shadow-md">
          <img 
            src="https://images.unsplash.com/photo-1508964942882-e2cd3dd94fbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
            alt="Experiencia en Suiza" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ServicesFeatures;
