
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users, Heart } from "lucide-react";

export const ToursCTA = () => {
  return (
    <section className="bg-gradient-to-r from-red-700 to-red-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-lg mb-8 text-gray-100">
            Podemos diseñar un tour personalizado exclusivamente para ti y tu grupo. 
            Dinos tus preferencias, lugares que deseas visitar y tiempo disponible, 
            y nuestros expertos locales te crearán una experiencia única en Suiza.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <MapPin className="w-10 h-10 text-yellow-300 mx-auto mb-3" />
              <h3 className="font-medium text-xl mb-2">Destinos a tu elección</h3>
              <p className="text-gray-200 text-sm">
                Visita los lugares que más te interesen, ya sea los famosos o rincones secretos
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <Calendar className="w-10 h-10 text-yellow-300 mx-auto mb-3" />
              <h3 className="font-medium text-xl mb-2">Horario flexible</h3>
              <p className="text-gray-200 text-sm">
                Elige la duración y fecha que mejor se adapte a tus planes de viaje
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <Users className="w-10 h-10 text-yellow-300 mx-auto mb-3" />
              <h3 className="font-medium text-xl mb-2">Grupo privado</h3>
              <p className="text-gray-200 text-sm">
                Disfruta de la atención exclusiva de nuestros guías para tu grupo
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <Heart className="w-10 h-10 text-yellow-300 mx-auto mb-3" />
              <h3 className="font-medium text-xl mb-2">Experiencias únicas</h3>
              <p className="text-gray-200 text-sm">
                Vive momentos especiales adaptados a tus intereses y pasiones
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-red-800 hover:bg-gray-100 px-8 py-6 text-lg font-bold"
              asChild
            >
              <Link to="/tours/personalizado">Crear tour personalizado</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-bold"
              asChild
            >
              <Link to="/contacto">Contactar ahora</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
