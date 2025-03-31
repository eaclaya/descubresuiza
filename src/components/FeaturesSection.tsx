
import { Check, Music, Battery, Wifi } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Music className="w-6 h-6" />,
      title: "Sonido Inmersivo",
      description: "Drivers dinámicos de 40mm con tecnología de audio espacial para una experiencia envolvente."
    },
    {
      icon: <Check className="w-6 h-6" />,
      title: "Cancelación de Ruido",
      description: "Tecnología ANC adaptativa que elimina los ruidos ambientales para una experiencia de escucha pura."
    },
    {
      icon: <Battery className="w-6 h-6" />,
      title: "Batería de Larga Duración",
      description: "Hasta 30 horas de reproducción con ANC activado y carga rápida de 5 minutos para 3 horas de uso."
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      title: "Conectividad Premium",
      description: "Bluetooth 5.2 con conexión multidispositivo y códecs de audio avanzados como LDAC y aptX HD."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Características Excepcionales
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Diseñados para ofrecer el mejor rendimiento y comodidad durante todo el día, incluso en los entornos más exigentes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
