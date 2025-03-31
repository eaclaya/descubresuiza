
import { Mountain, Camera, Train, Utensils } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Mountain className="w-10 h-10" />,
      title: "Paisajes Alpinos",
      description: "Majestuosos Alpes suizos con picos nevados, glaciares impresionantes y vistas panorámicas que te dejarán sin aliento."
    },
    {
      icon: <Camera className="w-10 h-10" />,
      title: "Lagos Cristalinos",
      description: "Explora los lagos más hermosos de Europa, perfectos para fotografía, navegación y momentos de relajación absoluta."
    },
    {
      icon: <Train className="w-10 h-10" />,
      title: "Trenes Panorámicos",
      description: "Viaja en los famosos trenes suizos que recorren rutas espectaculares entre montañas, valles y cascadas."
    },
    {
      icon: <Utensils className="w-10 h-10" />,
      title: "Gastronomía Local",
      description: "Deléitate con fondues, raclettes, chocolates artesanales y otros manjares de la exquisita cocina suiza."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Experiencias Inolvidables
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Descubre lo mejor de Suiza con nuestros tours diseñados para mostrarte la esencia de este país alpino, desde sus paisajes naturales hasta su rica cultura.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto text-red-600">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
