
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "AirFlex Lite",
      price: "199",
      features: [
        "Drivers de 30mm",
        "Hasta 20h de batería",
        "Cancelación de ruido pasiva",
        "Bluetooth 5.0",
        "Conexión a un dispositivo"
      ],
      isPopular: false
    },
    {
      name: "AirFlex Pro",
      price: "299",
      features: [
        "Drivers de 40mm Hi-Res",
        "Hasta 30h de batería",
        "Cancelación de ruido activa",
        "Bluetooth 5.2 y códecs avanzados",
        "Conexión multidispositivo"
      ],
      isPopular: true
    },
    {
      name: "AirFlex Ultra",
      price: "399",
      features: [
        "Drivers de 50mm HD",
        "Hasta 40h de batería",
        "Cancelación de ruido adaptativa",
        "Bluetooth 5.2 y todos los códecs",
        "Audio 3D personalizado"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Elige tu modelo
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Tenemos el AirFlex perfecto para ti, desde el modelo básico hasta el más avanzado.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl overflow-hidden shadow-sm ${
                plan.isPopular ? 'ring-2 ring-black relative' : ''
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-black text-white text-xs font-semibold px-3 py-1">
                  Más popular
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold">{plan.price}€</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.isPopular 
                      ? 'bg-black text-white hover:bg-gray-800' 
                      : 'bg-white text-black border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Comprar ahora
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
