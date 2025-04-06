import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, MapPin, Users, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const Tours = () => {
  const tours = [
    {
      id: "zurich",  // ID que coincide con el que hemos definido en TourDetail
      name: "Tour de Zúrich",
      description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza.",
      price: {
        group: {
          original: 195.00,
          offer: 170.00
        },
        private: {
          original: 850.00,
          offer: 750.00
        },
        privateWithPhotoshoot: {
          original: 1200.00,
          offer: 1050.00
        }
      },
      displayPrice: "170",
      currency: "CHF",
      duration: "1 día",
      destinations: ["Zúrich", "Cascadas del Rin", "Fábrica de Chocolate Lindt"],
      startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
      features: [
        "Visita a las Cascadas del Rin",
        "Recorrido a pie por Zúrich",
        "Visita a la Fábrica de Chocolate Lindt",
        "Degustación de chocolate",
        "Guía en español e inglés",
        "Grupos reducidos (máx. 7 personas)"
      ],
      highlights: [
        {
          name: "Cascadas del Rin",
          description: "Admirar las cataratas más grandes de Europa",
          duration: "1 hora"
        },
        {
          name: "Recorrido por Zúrich",
          description: "Explorar calles históricas y monumentos emblemáticos",
          duration: "2 horas"
        },
        {
          name: "Almuerzo Local",
          description: "Pausa para disfrutar de la gastronomía suiza",
          duration: "1 hora"
        },
        {
          name: "Fábrica de Chocolate Lindt",
          description: "Conocer el proceso de fabricación y degustar chocolate",
          duration: "2 horas"
        }
      ],
      included: [
        "Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor",
        "Recogida en hotel",
        "Entrada a la Fábrica de Chocolate Lindt"
      ],
      notIncluded: [
        "Almuerzo",
        "Propina"
      ],
      groupSize: "Max. 7 personas",
      isPopular: true,
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95"
    },
    {
      id: "lucerna",
      name: "Tour de Lucerna",
      description: "Descubre la encantadora ciudad de Lucerna, combinando historia, cultura, gastronomía y naturaleza.",
      price: "150",
      currency: "CHF",
      duration: "1 día",
      destinations: ["Lucerna", "Monte Rigi", "Lago de Lucerna"],
      startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
      features: [
        "Visita al Puente de la Capilla",
        "Recorrido a pie por Lucerna",
        "Visita al Monte Rigi",
        "Paseo en barco por el Lago de Lucerna",
        "Guía en español e inglés",
        "Grupos reducidos (máx. 7 personas)"
      ],
      highlights: [
        {
          name: "Puente de la Capilla",
          description: "Admirar el puente de madera más antiguo de Europa",
          duration: "1 hora"
        },
        {
          name: "Recorrido por Lucerna",
          description: "Explorar calles históricas y monumentos emblemáticos",
          duration: "2 horas"
        },
        {
          name: "Almuerzo Local",
          description: "Pausa para disfrutar de la gastronomía suiza",
          duration: "1 hora"
        },
        {
          name: "Monte Rigi",
          description: "Conocer el proceso de fabricación y degustar chocolate",
          duration: "2 horas"
        }
      ],
      included: [
        "Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor",
        "Recogida en hotel",
        "Entrada al Monte Rigi"
      ],
      notIncluded: [
        "Almuerzo",
        "Propina"
      ],
      groupSize: "Max. 7 personas",
      isPopular: false,
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95"
    },
    {
      id: "interlaken",
      name: "Tour de Interlaken",
      description: "Descubre la encantadora ciudad de Interlaken, combinando historia, cultura, gastronomía y naturaleza.",
      price: "150",
      currency: "CHF",
      duration: "1 día",
      destinations: ["Interlaken", "Jungfraujoch", "Lago de Thun"],
      startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
      features: [
        "Visita al Jungfraujoch",
        "Recorrido a pie por Interlaken",
        "Visita al Lago de Thun",
        "Paseo en barco por el Lago de Thun",
        "Guía en español e inglés",
        "Grupos reducidos (máx. 7 personas)"
      ],
      highlights: [
        {
          name: "Jungfraujoch",
          description: "Admirar el Top of Europe",
          duration: "1 hora"
        },
        {
          name: "Recorrido por Interlaken",
          description: "Explorar calles históricas y monumentos emblemáticos",
          duration: "2 horas"
        },
        {
          name: "Almuerzo Local",
          description: "Pausa para disfrutar de la gastronomía suiza",
          duration: "1 hora"
        },
        {
          name: "Lago de Thun",
          description: "Conocer el proceso de fabricación y degustar chocolate",
          duration: "2 horas"
        }
      ],
      included: [
        "Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor",
        "Recogida en hotel",
        "Entrada al Jungfraujoch"
      ],
      notIncluded: [
        "Almuerzo",
        "Propina"
      ],
      groupSize: "Max. 7 personas",
      isPopular: false,
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95"
    },
  ];

  const [filters, setFilters] = useState({
    duration: "",
    destination: "",
    price: "",
    type: "",
  });

  const handleFilterChange = (e: any) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white">
      <Helmet>
        <title>Tours por Suiza | Descubre Suiza</title>
        <meta name="description" content="Explora nuestra selección de tours privados por Suiza. Alpes Suizos, Zúrich, Lucerna, Interlaken, Zermatt y más destinos con guías locales expertos." />
        <meta name="keywords" content="tours suiza, excursiones suiza, turismo suiza, alpes suizos, zúrich, lucerna, interlaken, zermatt" />
      </Helmet>
      <Header />
      <main>
        <section className="py-20 bg-gradient-to-br from-red-50 to-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">Tours por Suiza</h1>
            <p className="text-xl text-center text-gray-600 max-w-3xl mx-auto mb-12">
              Descubre la belleza de Suiza con nuestros tours personalizados, diseñados para mostrarte lo mejor de este país alpino.
            </p>

            <div className="bg-white p-4 rounded-lg shadow-md mb-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center">
                <Filter className="mr-2 text-red-500 h-5 w-5" />
                <span className="font-medium">Filtrar por:</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full md:w-auto">
                {/* Placeholder filters */}
                <select className="border rounded-md p-2 bg-white text-gray-800">
                  <option value="">Duración</option>
                  <option value="1">1 día</option>
                  <option value="2-3">2-3 días</option>
                  <option value="4+">4+ días</option>
                </select>
                <select className="border rounded-md p-2 bg-white text-gray-800">
                  <option value="">Destino</option>
                  <option value="zurich">Zúrich</option>
                  <option value="bern">Berna</option>
                  <option value="lucerne">Lucerna</option>
                  <option value="interlaken">Interlaken</option>
                </select>
                <select className="border rounded-md p-2 bg-white text-gray-800">
                  <option value="">Precio</option>
                  <option value="0-200">Menos de 200 CHF</option>
                  <option value="200-500">200-500 CHF</option>
                  <option value="500+">Más de 500 CHF</option>
                </select>
                <select className="border rounded-md p-2 bg-white text-gray-800">
                  <option value="">Tipo de tour</option>
                  <option value="private">Privado</option>
                  <option value="group">Grupo</option>
                  <option value="luxury">Lujo</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tours.map((tour) => (
                <div
                  key={tour.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={tour.image}
                      alt={tour.name}
                      className="w-full h-64 object-cover"
                    />
                    {tour.isPopular && (
                      <div className="absolute top-4 right-4 bg-white text-red-600 px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                        Popular
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2 text-gray-900">{tour.name}</h2>
                    <p className="text-gray-600 mb-4">{tour.description}</p>

                    <div className="flex items-center mb-4 text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-1 text-red-500" />
                      <span className="mr-3">{tour.duration}</span>
                      <MapPin className="h-4 w-4 mr-1 text-red-500" />
                      <span className="truncate">
                        {tour.destinations?.slice(0, 2).join(", ")}
                        {tour.destinations?.length > 2 ? "..." : ""}
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <Calendar className="h-4 w-4 mr-1 text-red-500" />
                        <span className="text-sm text-gray-700">Próximas fechas:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {tour.startDates?.slice(0, 3).map((date, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-1 rounded"
                          >
                            {date}
                          </span>
                        ))}
                        {tour.startDates?.length > 3 && (
                          <span className="text-xs text-gray-500 flex items-center">
                            y más...
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">
                        Lo más destacado:
                      </h3>
                      <ul className="space-y-1">
                        {tour.features?.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <Check className="h-4 w-4 mt-0.5 mr-2 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between mt-6">
                      <div>
                        <p className="text-sm text-gray-500">Desde</p>
                        <p className="text-2xl font-bold text-red-600">
                          {typeof tour.price === 'string' ? (
                            tour.price
                          ) : tour.displayPrice ? (
                            `${tour.displayPrice} ${tour.currency}`
                          ) : (
                            `${tour.price?.group?.offer || '---'} ${tour.currency}`
                          )}
                        </p>
                      </div>
                      <Link to={`/tour/${tour.id}`}>
                        <Button variant="default" className="bg-red-600 hover:bg-red-700">
                          Ver detalles
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Tours Personalizados</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Diseñamos tu Viaje a Medida</h3>
                <p className="text-gray-600 mb-4">
                  ¿Tienes un itinerario específico en mente? ¿Quieres combinar destinos o añadir experiencias únicas? Nuestro equipo de expertos puede diseñar un tour personalizado que se adapte perfectamente a tus deseos y necesidades.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mt-0.5 mr-2 text-green-500" />
                    <span>Itinerario flexible y personalizable</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mt-0.5 mr-2 text-green-500" />
                    <span>Guías profesionales que hablan tu idioma</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mt-0.5 mr-2 text-green-500" />
                    <span>Transportes privados y confortables</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 mt-0.5 mr-2 text-green-500" />
                    <span>Experiencias exclusivas y auténticas</span>
                  </li>
                </ul>
                <Link to="/contacto">
                  <Button className="bg-red-600 hover:bg-red-700">
                    Solicitar presupuesto
                  </Button>
                </Link>
              </div>
              <div className="relative h-96 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
                  alt="Paisaje de montañas en Suiza"
                  className="absolute inset-0 w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 lg:p-12 text-white max-w-md">
                  <div className="text-3xl font-bold mb-2">Desde 999€</div>
                  <p className="text-gray-300">Precios variables según duración e inclusiones</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Tours;
