
import { Star } from "lucide-react";

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Carlos Rodríguez",
      avatar: "CR",
      rating: 5,
      text: "Los AirFlex Pro superaron mis expectativas. La calidad de sonido es excepcional y la cancelación de ruido funciona a la perfección. Los uso todos los días en la oficina y durante mis viajes."
    },
    {
      name: "Laura Martínez",
      avatar: "LM",
      rating: 4,
      text: "Excelente calidad de sonido y muy cómodos incluso después de horas de uso. La batería dura lo prometido. Mi única queja es que la app podría tener más opciones de personalización."
    },
    {
      name: "Javier García",
      avatar: "JG",
      rating: 5,
      text: "Los mejores auriculares que he tenido. La cancelación de ruido es impresionante y el sonido es muy equilibrado. La conexión con múltiples dispositivos funciona sin problemas."
    }
  ];

  return (
    <section id="reviews" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Miles de personas ya disfrutan de la experiencia AirFlex. Estas son algunas de sus opiniones.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-medium mr-3">
                  {review.avatar}
                </div>
                <div>
                  <div className="font-semibold">{review.name}</div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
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
