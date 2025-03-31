
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, Users } from "lucide-react";

const SpecsSection = () => {
  const destinations = [
    { 
      name: "Zermatt", 
      highlight: "Matterhorn", 
      description: "Famoso pueblo alpino a los pies del icónico Matterhorn, perfecto para esquí y senderismo.",
      image: "https://images.unsplash.com/photo-1565108145644-7c5a75b4de16?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Esquí", "Senderismo", "Fotografía", "Teleféricos"]
    },
    { 
      name: "Lucerna", 
      highlight: "Puente de la Capilla", 
      description: "Ciudad medieval junto al lago con el histórico Puente de la Capilla y murallas antiguas.",
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Paseos en barco", "Museos", "Arquitectura", "Compras"] 
    },
    { 
      name: "Interlaken", 
      highlight: "Jungfrau", 
      description: "Ubicada entre dos lagos y puerta de entrada a la región montañosa de Jungfrau.",
      image: "https://images.unsplash.com/photo-1520681279314-f819c8dde4fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Parapente", "Rafting", "Montañismo", "Top of Europe"] 
    },
    { 
      name: "Ginebra", 
      highlight: "Lago Lemán", 
      description: "Ciudad cosmopolita con organismos internacionales y el famoso Jet d'Eau en el lago Lemán.",
      image: "https://images.unsplash.com/photo-1550340499-a6c60c45bc5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Visitas culturales", "Cruceros", "Viñedos", "Relojería"] 
    },
    { 
      name: "Lugano", 
      highlight: "Riviera Suiza", 
      description: "Ciudad de influencia italiana con clima mediterráneo a orillas del lago Lugano.",
      image: "https://images.unsplash.com/photo-1623776025811-fd139155a39b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Paseos", "Gastronomía italiana", "Navegación", "Montaña San Salvatore"] 
    },
    { 
      name: "Berna", 
      highlight: "Centro histórico UNESCO", 
      description: "Capital de Suiza con un centro histórico medieval Patrimonio de la UNESCO.",
      image: "https://images.unsplash.com/photo-1561132202-acbe095a5466?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Foso de osos", "Reloj astronómico", "Río Aare", "Mercados"] 
    },
    { 
      name: "Grindelwald", 
      highlight: "Eiger", 
      description: "Idílico pueblo con vistas a las famosas montañas Eiger, Mönch y Jungfrau.",
      image: "https://images.unsplash.com/photo-1534777410147-084a460870fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Tirolinas", "Esquí", "Senderismo", "First Cliff Walk"] 
    },
    { 
      name: "Montreux", 
      highlight: "Riviera Suiza", 
      description: "Ciudad encantadora a orillas del lago Lemán, famosa por su festival de jazz.",
      image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Festival de Jazz", "Castillo de Chillon", "Viñedos de Lavaux", "Queen Studio"] 
    },
    { 
      name: "St. Moritz", 
      highlight: "Destino de lujo", 
      description: "Exclusivo resort alpino, sede de los Juegos Olímpicos de Invierno y destino de la alta sociedad.",
      image: "https://images.unsplash.com/photo-1577130740444-464a4b4b2526?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Esquí de elite", "Polo sobre hielo", "Lagos alpinos", "Spas de lujo"] 
    },
    { 
      name: "Basilea", 
      highlight: "Ciudad cultural", 
      description: "Ciudad fronteriza conocida por sus museos de arte, arquitectura y carnaval anual.",
      image: "https://images.unsplash.com/photo-1562044840-1f22783a0b38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      activities: ["Art Basel", "Carnaval", "Museo Tinguely", "Cruceros por el Rin"] 
    },
  ];

  return (
    <section id="specs" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Destinos de Ensueño
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Destinos Emblemáticos de Suiza
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Suiza ofrece una increíble variedad de destinos que combinan naturaleza espectacular, cultura rica y experiencias únicas en un país compacto. Descubre nuestros favoritos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Explora lo mejor de Suiza
            </h3>
            <p className="text-lg text-gray-600 mb-10">
              Desde los impresionantes Alpes hasta ciudades medievales perfectamente conservadas, nuestros tours te llevan a los destinos más emblemáticos de Suiza con tiempo suficiente para sumergirte en cada experiencia.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {destinations.slice(0, 8).map((destination, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 hover:border-red-300 transition-colors">
                  <div className="font-semibold">{destination.name}</div>
                  <div className="text-sm text-red-600">{destination.highlight}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Ver todos los destinos
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1531973486364-5fa64260d75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1065&q=80"
                alt="Paisaje Suizo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-red-600 text-white px-6 py-4 rounded-lg">
              <div className="text-sm">Visita</div>
              <div className="text-2xl font-bold">10+ Destinos</div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-12">Destacados en nuestros tours</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {destinations.slice(0, 4).map((destination, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="relative h-48">
                  <img 
                    src={destination.image} 
                    alt={destination.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white text-red-600 text-xs font-semibold px-2 py-1 rounded-full">
                    Popular
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-lg mb-1">{destination.name}</h4>
                  <p className="text-sm text-red-600 mb-2">{destination.highlight}</p>
                  <p className="text-sm text-gray-600 mb-3">{destination.description}</p>
                  
                  <div className="border-t border-gray-100 pt-3 mt-3">
                    <div className="flex flex-wrap gap-2">
                      {destination.activities.map((activity, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>2-3 días</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <Users className="w-3 h-3 mr-1" />
                      <span>Grupos pequeños</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
