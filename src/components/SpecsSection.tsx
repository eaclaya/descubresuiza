
const SpecsSection = () => {
  const destinations = [
    { name: "Zermatt", highlight: "Matterhorn", description: "Famoso pueblo alpino a los pies del icónico Matterhorn, perfecto para esquí y senderismo." },
    { name: "Lucerna", highlight: "Puente de la Capilla", description: "Ciudad medieval junto al lago con el histórico Puente de la Capilla y murallas antiguas." },
    { name: "Interlaken", highlight: "Jungfrau", description: "Ubicada entre dos lagos y puerta de entrada a la región montañosa de Jungfrau." },
    { name: "Ginebra", highlight: "Lago Lemán", description: "Ciudad cosmopolita con organismos internacionales y el famoso Jet d'Eau en el lago Lemán." },
    { name: "Lugano", highlight: "Riviera Suiza", description: "Ciudad de influencia italiana con clima mediterráneo a orillas del lago Lugano." },
    { name: "Berna", highlight: "Centro histórico UNESCO", description: "Capital de Suiza con un centro histórico medieval Patrimonio de la UNESCO." },
    { name: "Grindelwald", highlight: "Eiger", description: "Idílico pueblo con vistas a las famosas montañas Eiger, Mönch y Jungfrau." },
    { name: "Montreux", highlight: "Riviera Suiza", description: "Ciudad encantadora a orillas del lago Lemán, famosa por su festival de jazz." },
    { name: "St. Moritz", highlight: "Destino de lujo", description: "Exclusivo resort alpino, sede de los Juegos Olímpicos de Invierno y destino de la alta sociedad." },
    { name: "Basilea", highlight: "Ciudad cultural", description: "Ciudad fronteriza conocida por sus museos de arte, arquitectura y carnaval anual." },
  ];

  return (
    <section id="specs" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
              Destinos Emblemáticos
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              Suiza ofrece una increíble variedad de destinos que combinan naturaleza espectacular, cultura rica y experiencias únicas en un país compacto.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {destinations.slice(0, 8).map((destination, index) => (
                <div key={index} className="border-b border-gray-200 pb-3">
                  <div className="font-semibold">{destination.name}</div>
                  <div className="text-sm text-red-600">{destination.highlight}</div>
                </div>
              ))}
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
      </div>
    </section>
  );
};

export default SpecsSection;
