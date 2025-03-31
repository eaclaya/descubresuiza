
const SpecsSection = () => {
  const specs = [
    { name: "Drivers", value: "Dinámicos de 40mm" },
    { name: "Respuesta de frecuencia", value: "20Hz - 40kHz" },
    { name: "Impedancia", value: "32 ohmios" },
    { name: "Sensibilidad", value: "105dB/mW" },
    { name: "Conectividad", value: "Bluetooth 5.2, USB-C, Jack 3.5mm" },
    { name: "Códecs", value: "SBC, AAC, LDAC, aptX HD" },
    { name: "Duración de batería", value: "30h (ANC activado), 45h (ANC desactivado)" },
    { name: "Tiempo de carga", value: "2h completa, 5min para 3h de uso" },
    { name: "Resistencia", value: "IP55 (polvo y agua)" },
    { name: "Peso", value: "255g" },
  ];

  return (
    <section id="specs" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              Especificaciones Técnicas
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              Los AirFlex Pro incorporan lo último en tecnología de audio para ofrecerte la mejor experiencia de escucha posible.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {specs.map((spec, index) => (
                <div key={index} className="border-b border-gray-200 pb-3">
                  <div className="text-sm text-gray-500">{spec.name}</div>
                  <div className="font-medium">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1065&q=80"
                alt="AirFlex Pro Specs"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-black text-white px-6 py-4 rounded-lg">
              <div className="text-sm">Peso</div>
              <div className="text-2xl font-bold">255g</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
