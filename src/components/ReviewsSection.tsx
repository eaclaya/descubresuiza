
import { Star } from "lucide-react";

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Carlos Rodríguez",
      avatar: "CR",
      country: "España",
      rating: 5,
      text: "Nuestro viaje a Suiza fue simplemente espectacular. Los paisajes son aún más impresionantes en persona que en las fotos. El guía fue muy profesional y nos mostró lugares que no habríamos descubierto por nuestra cuenta."
    },
    {
      name: "Laura Martínez",
      avatar: "LM",
      country: "México",
      rating: 5,
      text: "El tour Suiza Panorámica superó todas nuestras expectativas. La organización fue perfecta, los hoteles excelentes y las experiencias inolvidables. Sin duda, volveremos para conocer más de este hermoso país."
    },
    {
      name: "Javier García",
      avatar: "JG",
      country: "Argentina",
      rating: 5,
      text: "Una experiencia maravillosa. Los trenes panorámicos son impresionantes y las ciudades tienen un encanto único. El trato recibido fue excelente y pudimos disfrutar de cada momento sin preocupaciones."
    }
  ];

  return (
    <section id="reviews" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Lo que dicen nuestros viajeros
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Miles de personas ya han descubierto Suiza con nosotros. Estas son algunas de sus experiencias.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-medium mr-3">
                  {review.avatar}
                </div>
                <div>
                  <div className="font-semibold">{review.name}</div>
                  <div className="text-sm text-gray-500">{review.country}</div>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600 italic">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
