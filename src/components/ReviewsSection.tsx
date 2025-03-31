
import { Star, MessageSquare, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Carlos Rodríguez",
      avatar: "CR",
      country: "España",
      tour: "Suiza Panorámica",
      date: "Marzo 2023",
      rating: 5,
      text: "Nuestro viaje a Suiza fue simplemente espectacular. Los paisajes son aún más impresionantes en persona que en las fotos. El guía fue muy profesional y nos mostró lugares que no habríamos descubierto por nuestra cuenta. El alojamiento de primera clase y la organización impecable.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Laura Martínez",
      avatar: "LM",
      country: "México",
      tour: "Gran Tour Suizo",
      date: "Enero 2023",
      rating: 5,
      text: "El tour Suiza Panorámica superó todas nuestras expectativas. La organización fue perfecta, los hoteles excelentes y las experiencias inolvidables. Sin duda, volveremos para conocer más de este hermoso país. Los trenes panorámicos son una experiencia que todos deberían vivir al menos una vez.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Javier García",
      avatar: "JG",
      country: "Argentina",
      tour: "Suiza Esencial",
      date: "Mayo 2023",
      rating: 5,
      text: "Una experiencia maravillosa. Los trenes panorámicos son impresionantes y las ciudades tienen un encanto único. El trato recibido fue excelente y pudimos disfrutar de cada momento sin preocupaciones. La gastronomía local fue otro de los puntos destacados del viaje, especialmente los quesos y chocolates.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Ana Fernández",
      avatar: "AF",
      country: "Colombia",
      tour: "Suiza Panorámica",
      date: "Febrero 2023",
      rating: 5,
      text: "Viajamos en familia y todos quedamos encantados. Las actividades estaban bien pensadas para todas las edades y el ritmo del tour permitía disfrutar sin agobios. Los Alpes suizos son impresionantes y las vistas desde el tren Glacier Express simplemente indescriptibles.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Miguel Ángel Herrera",
      avatar: "MH",
      country: "España",
      tour: "Gran Tour Suizo",
      date: "Abril 2023",
      rating: 4,
      text: "Un viaje muy completo que nos permitió conocer lo mejor de Suiza. El alojamiento fue excelente y los guías muy profesionales. Recomiendo especialmente las excursiones a los lagos y la visita a las fábricas de chocolate. Un pequeño inconveniente con el clima, pero la agencia lo solucionó perfectamente.",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Patricia Gómez",
      avatar: "PG",
      country: "Chile",
      tour: "Suiza Personalizado",
      date: "Junio 2023",
      rating: 5,
      text: "Optamos por un tour personalizado y fue la mejor decisión. Pudimos ajustar el itinerario a nuestro ritmo e intereses. Los lugares seleccionados fueron maravillosos y el guía supo adaptarse perfectamente a lo que buscábamos. Una experiencia que repetiremos sin duda.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    }
  ];

  const stats = [
    { label: "Clientes satisfechos", value: "2,500+" },
    { label: "Tours realizados", value: "850+" },
    { label: "Años de experiencia", value: "15+" },
    { label: "Destinos en Suiza", value: "35+" }
  ];

  return (
    <section id="reviews" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Lo que dicen nuestros viajeros
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Miles de personas ya han descubierto Suiza con nosotros. Estas son algunas de sus experiencias y opiniones sobre nuestros servicios.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.slice(0, 3).map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all relative">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-red-100" />
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold">{review.name}</div>
                  <div className="text-sm text-gray-500">{review.country}</div>
                </div>
              </div>
              <div className="flex mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mb-4">
                <span>{review.tour}</span>
                <span>{review.date}</span>
              </div>
              <p className="text-gray-600 italic mb-2">"{review.text}"</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" className="border-gray-300 hover:bg-gray-50">
            Ver más testimonios
          </Button>
        </div>
        
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                La Experiencia Suiza
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Cifras que hablan por sí solas</h3>
              <p className="text-gray-600 mb-8">
                A lo largo de los años, nos hemos consolidado como especialistas en viajes a Suiza, ofreciendo experiencias de calidad y generando momentos inolvidables para nuestros clientes.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-red-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Reserva tu experiencia
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {reviews.slice(3, 5).map((review, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic mb-3">"{review.text.substring(0, 80)}..."</p>
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                        <img 
                          src={review.image} 
                          alt={review.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-medium">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.tour}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4 mt-6">
                {reviews.slice(5, 6).map((review, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic mb-3">"{review.text.substring(0, 80)}..."</p>
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                        <img 
                          src={review.image} 
                          alt={review.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-medium">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.tour}</div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="bg-red-50 p-4 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-red-400 mr-2" />
                  <span className="text-sm text-red-600 font-medium">Tu opinión es importante</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
