
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, MapPin, Clock, Calendar, ShoppingCart } from "lucide-react";
import TourPricing, { TourPlan } from "@/components/tours/TourPricing";
import TourImages from "@/components/tours/TourImages";
import TourItinerary, { ItineraryStop } from "@/components/tours/TourItinerary";
import TourMap from "@/components/tours/TourMap";
import TourBookingForm from "@/components/tours/TourBookingForm";

// Define la estructura de datos para un tour
interface Tour {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  location: string;
  coverImage: string;
  images: string[];
  mapUrl: string;
  plans: TourPlan[];
  itineraryStops: ItineraryStop[];
  lat?: number;
  lng?: number;
}

// Función para obtener los datos del tour según el ID
const getTourData = (tourId: string): Tour | undefined => {
  const toursData: Record<string, Tour> = {
    zurich: {
      id: "zurich",
      title: "City Tour por Zúrich",
      subtitle: "Cultura, historia y paisajes urbanos",
      description: "Explora Zúrich, la ciudad más grande de Suiza, en este fascinante tour que te llevará por sus monumentos históricos, sus calles adoquinadas llenas de encanto y las impresionantes vistas desde puntos estratégicos. Este recorrido combina perfectamente cultura, historia y la belleza urbana contemporánea.\n\nComenzaremos en el casco antiguo, recorriendo sus calles estrechas y descubriendo iglesias medievales como el Grossmünster y el Fraumünster con sus impresionantes vidrieras de Marc Chagall. Continuaremos por la elegante Bahnhofstrasse, famosa por sus tiendas de lujo y relojerías suizas.\n\nLuego nos dirigiremos hacia las orillas del lago de Zúrich para disfrutar de vistas panorámicas de la ciudad y los Alpes al fondo, antes de terminar el recorrido en una tradicional confitería suiza donde podrás degustar las famosas trufas de chocolate.",
      duration: "8 horas",
      location: "Zúrich, Suiza",
      coverImage: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
      images: [
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
        "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
        "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      ],
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d86013.11904280644!2d8.4408438628029!3d47.37748422183079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900b9749bea219%3A0xe66e8df1e71fdc03!2zWsO8cmljaCwgU3VpemE!5e0!3m2!1ses!2ses!4v1671536553695!5m2!1ses!2ses",
      lat: 47.3769,
      lng: 8.5417,
      plans: [
        {
          id: "zurich-grupal",
          name: "Tour Grupal",
          regularPrice: 289.00,
          discountPrice: 249.00,
          description: "Explora Zúrich en un grupo reducido con transporte, guía y todas las visitas incluidas.",
          type: "grupal",
          maxPeople: 8
        },
        {
          id: "zurich-privado",
          name: "Tour Privado",
          regularPrice: 489.00,
          discountPrice: 449.00,
          description: "Disfruta de un recorrido exclusivo con itinerario flexible y atención personalizada.",
          type: "privado",
          maxPeople: 4,
          isPromoted: true
        },
        {
          id: "zurich-foto",
          name: "Tour Privado + Fotógrafo",
          regularPrice: 689.00,
          discountPrice: 649.00,
          description: "Todos los beneficios del tour privado más un fotógrafo profesional para capturar tus mejores momentos.",
          type: "privado-foto",
          maxPeople: 4
        }
      ],
      itineraryStops: [
        {
          id: "rhine-falls",
          title: "Cascadas del Rin",
          duration: "1.5 horas",
          description: "Las Cataratas del Rin son las cataratas más grandes de Europa, situadas en el curso alto del río Rin, entre los municipios de Neuhausen am Rheinfall y Laufen-Uhwiesen. Tendrás la oportunidad de ver estas impresionantes cascadas desde varios miradores y realizar un paseo en barco opcional para acercarte a la base de las cascadas.",
          imageUrl: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
          rating: 4.8,
          reviewCount: 1256,
          includesEntry: true
        },
        {
          id: "zurich-walking",
          title: "Recorrido a Pie por Zúrich",
          duration: "2 horas",
          description: "Pasearemos por las calles adoquinadas de la ciudad vieja, visitando lugares emblemáticos como la Catedral de Grossmünster, la Iglesia de Fraumünster con sus famosas vidrieras de Marc Chagall, y la elegante calle comercial Bahnhofstrasse. Conocerás la historia de Zúrich mientras disfrutas de la atmósfera única de esta hermosa ciudad suiza.",
          imageUrl: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
          rating: 4.7,
          reviewCount: 945
        },
        {
          id: "lindt-home",
          title: "Fábrica de Chocolate Lindt",
          duration: "1.5 horas",
          description: "Visita la casa del chocolate suizo en el Lindt Home of Chocolate, donde podrás aprender todo sobre la historia y el proceso de elaboración del chocolate suizo. El recorrido incluye una visita al museo interactivo, exhibiciones sobre el proceso de producción y, por supuesto, deliciosas degustaciones. También tendrás tiempo para comprar chocolates en la tienda más grande de Lindt.",
          imageUrl: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
          rating: 4.9,
          reviewCount: 1589,
          includesEntry: true
        }
      ]
    },
    alpes: {
      id: "alpes",
      title: "Tour por los Alpes Suizos",
      subtitle: "Descubre la majestuosidad de las montañas suizas",
      description: "Embárcate en una travesía inolvidable a través de los espectaculares Alpes Suizos. Este tour ha sido cuidadosamente diseñado para ofrecerte lo mejor de los paisajes alpinos, combinando destinos icónicos y joyas ocultas que solo los lugareños conocen.\n\nComienza tu aventura en el impresionante Lago Lungern, conocido por sus aguas cristalinas de color turquesa. Continúa hacia las Cataratas de Giessbach, una cascada de 14 etapas que desemboca en el Lago Brienz, ofreciendo un espectáculo natural único.\n\nA continuación, visitarás el encantador pueblo de Grindelwald, situado al pie del impresionante Eiger. Aquí tendrás la opción de subir en teleférico para disfrutar de vistas panorámicas inigualables de los Alpes berneses.\n\nEl viaje culmina en el pintoresco valle de Lauterbrunnen, hogar de 72 cascadas, incluida la famosa cascada Staubbach. Este valle, que inspiró a J.R.R. Tolkien para crear Rivendell, te dejará sin aliento con sus acantilados verticales y paisajes idílicos.",
      duration: "9 horas",
      location: "Alpes Suizos",
      coverImage: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      images: [
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      ],
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d695365.6432286936!2d7.5985187308593755!3d46.56702400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478fa2c94593a323%3A0xce577f48153d2abd!2sJungfrau%2C%20Suiza!5e0!3m2!1ses!2ses!4v1671536639578!5m2!1ses!2ses",
      lat: 46.5367,
      lng: 7.9622,
      plans: [
        {
          id: "alpes-grupal",
          name: "Tour Grupal",
          regularPrice: 289.00,
          discountPrice: 249.00,
          description: "Explora los Alpes Suizos en un grupo reducido con transporte, guía y todas las visitas incluidas.",
          type: "grupal",
          maxPeople: 8
        },
        {
          id: "alpes-privado",
          name: "Tour Privado",
          regularPrice: 489.00,
          discountPrice: 449.00,
          description: "Disfruta de un recorrido exclusivo con itinerario flexible y atención personalizada.",
          type: "privado",
          maxPeople: 4,
          isPromoted: true
        },
        {
          id: "alpes-foto",
          name: "Tour Privado + Fotógrafo",
          regularPrice: 689.00,
          discountPrice: 649.00,
          description: "Todos los beneficios del tour privado más un fotógrafo profesional para capturar tus mejores momentos.",
          type: "privado-foto",
          maxPeople: 4
        }
      ],
      itineraryStops: [
        {
          id: "lake-lungern",
          title: "Lago Lungern",
          duration: "1 hora",
          description: "El Lago Lungern es uno de los lagos más hermosos de Suiza, famoso por sus aguas turquesas. Disfrutarás de tiempo para admirar su belleza, tomar fotografías y respirar el aire puro de los Alpes. En días despejados, podrás ver el reflejo de las montañas en sus aguas cristalinas.",
          imageUrl: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
          rating: 4.8,
          reviewCount: 876
        },
        {
          id: "giessbach-falls",
          title: "Cataratas de Giessbach",
          duration: "1.5 horas",
          description: "Las Cataratas de Giessbach caen en 14 etapas hacia el Lago Brienz, creando un espectáculo natural impresionante. Realizaremos una caminata corta hasta varios miradores para apreciar las cataratas desde diferentes ángulos. También verás el histórico Hotel Giessbach, un edificio de época que añade un toque romántico al paisaje.",
          imageUrl: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
          rating: 4.7,
          reviewCount: 712,
          includesEntry: true
        },
        {
          id: "grindelwald",
          title: "Grindelwald",
          duration: "2 horas",
          description: "Visitaremos el encantador pueblo alpino de Grindelwald, situado en un valle verde rodeado por impresionantes montañas. Tendrás tiempo para explorar el pueblo, visitar sus tiendas de productos locales o disfrutar de un café con vistas a los Alpes. Opcionalmente, podrás subir en teleférico (no incluido) para disfrutar de panorámicas inigualables de la región de Jungfrau.",
          imageUrl: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
          rating: 4.9,
          reviewCount: 1243
        },
        {
          id: "lauterbrunnen",
          title: "Lauterbrunnen",
          duration: "2 horas",
          description: "Lauterbrunnen es un valle impresionante con 72 cascadas, incluyendo la famosa cascada Staubbach. Este valle, con sus acantilados verticales y paisajes idílicos, inspiró a J.R.R. Tolkien para crear Rivendell en El Señor de los Anillos. Exploraremos el pueblo y sus alrededores, visitando algunos de los miradores más espectaculares de la región.",
          imageUrl: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
          rating: 4.9,
          reviewCount: 1587
        }
      ]
    },
    appenzell: {
      id: "appenzell",
      title: "Tour por Appenzell",
      subtitle: "Tradición, naturaleza y sabores auténticos",
      description: "Descubre Appenzell, una de las regiones más tradicionales y pintorescas de Suiza, en este tour único que combina aventura, cultura y gastronomía. Conocida por sus casas coloridas, sus tradiciones vivas y sus espectaculares paisajes, Appenzell te ofrece una experiencia auténtica y alejada de los circuitos turísticos más concurridos.\n\nComenzaremos el día con una emocionante actividad en Kronberg Schlitteln, donde podrás disfrutar del tobogán alpino mientras contemplas vistas panorámicas impresionantes de la región. Luego, exploraremos el encantador pueblo de Appenzell, admirando sus edificios decorados con pinturas tradicionales y sumergiéndonos en su ambiente único.\n\nContinuaremos con una visita a la cervecería Brauerei Locher, donde conocerás el proceso de elaboración de la famosa cerveza Quöllfrisch y disfrutarás de una degustación. Tras un delicioso almuerzo con fondue suiza tradicional, culminaremos la jornada en el Chocolarium, un museo interactivo donde aprenderás todo sobre el chocolate suizo y podrás saborear algunas de sus deliciosas creaciones.",
      duration: "10 horas",
      location: "Appenzell, Suiza",
      coverImage: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      images: [
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      ],
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43409.72375850789!2d9.384594936596257!3d47.33701623950195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479b0a9b691ea79d%3A0x946afd7ce19b6e9!2s9050%20Appenzell%2C%20Suiza!5e0!3m2!1ses!2ses!4v1671536686762!5m2!1ses!2ses",
      lat: 47.3287,
      lng: 9.4086,
      plans: [
        {
          id: "appenzell-grupal",
          name: "Tour Grupal",
          regularPrice: 319.00,
          discountPrice: 289.00,
          description: "Explora Appenzell en un grupo reducido con transporte, guía y todas las visitas y degustaciones incluidas.",
          type: "grupal",
          maxPeople: 8
        },
        {
          id: "appenzell-privado",
          name: "Tour Privado",
          regularPrice: 519.00,
          discountPrice: 489.00,
          description: "Disfruta de un recorrido exclusivo con itinerario flexible y atención personalizada.",
          type: "privado",
          maxPeople: 4,
          isPromoted: true
        },
        {
          id: "appenzell-foto",
          name: "Tour Privado + Fotógrafo",
          regularPrice: 719.00,
          discountPrice: 689.00,
          description: "Todos los beneficios del tour privado más un fotógrafo profesional para capturar tus mejores momentos.",
          type: "privado-foto",
          maxPeople: 4
        }
      ],
      itineraryStops: [
        {
          id: "kronberg-schlitteln",
          title: "Kronberg Schlitteln",
          duration: "2 horas",
          description: "Comienza el día con una experiencia emocionante en el tobogán alpino de Kronberg. Disfrutarás de impresionantes vistas panorámicas mientras desciendes por la montaña en un divertido trineo sobre raíles. Esta actividad es adecuada para todas las edades y una forma perfecta de conectar con la naturaleza alpina.",
          imageUrl: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
          rating: 4.8,
          reviewCount: 456,
          includesEntry: true
        },
        {
          id: "appenzell-village",
          title: "Pueblo de Appenzell",
          duration: "1.5 horas",
          description: "Recorrido a pie por el pintoresco pueblo de Appenzell, famoso por sus coloridas casas decoradas con pinturas tradicionales. Pasearemos por sus calles peatonales, visitaremos la plaza principal y descubriremos la rica historia y cultura de esta región única de Suiza. Tendrás tiempo para explorar sus tiendas de productos locales y artesanía.",
          imageUrl: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
          rating: 4.7,
          reviewCount: 682
        },
        {
          id: "brewery-visit",
          title: "Brauerei Locher AG",
          duration: "1.5 horas",
          description: "Visita a la cervecería artesanal más famosa de Appenzell, donde conocerás el proceso de elaboración de la popular cerveza Quöllfrisch. Descubrirás los secretos de esta cerveza tradicional y disfrutarás de una degustación de sus diferentes variedades. La cervecería combina métodos tradicionales con tecnología moderna para crear cervezas de alta calidad.",
          imageUrl: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
          rating: 4.9,
          reviewCount: 378,
          includesEntry: true
        },
        {
          id: "chocolarium",
          title: "Chocolarium",
          duration: "2 horas",
          description: "Finaliza el día con una visita al Chocolarium, un museo interactivo donde aprenderás todo sobre la historia y el proceso de elaboración del chocolate suizo. Participarás en un taller donde podrás crear tu propio chocolate y, por supuesto, disfrutar de deliciosas degustaciones. Una experiencia dulce y educativa para todos los amantes del chocolate.",
          imageUrl: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
          rating: 4.8,
          reviewCount: 523,
          includesEntry: true
        }
      ]
    },
    pack: {
      id: "pack",
      title: "Pack Promocional 3 Tours Privados",
      subtitle: "Zúrich, Alpes y Appenzell",
      description: "¡Descubre lo mejor de Suiza en tan solo 3 días con nuestro exclusivo pack promocional! Este paquete está diseñado para ofrecerte una experiencia completa y variada, combinando lo mejor de la ciudad, la majestuosidad de los Alpes y la autenticidad de la Suiza rural en Appenzell.\n\nEste pack incluye tres tours privados consecutivos, con recogida en tu hotel en Zúrich y un guía experto que te acompañará durante toda la experiencia. Cada día descubrirás una faceta diferente de Suiza: la sofisticada Zúrich con sus cascadas y chocolate, los impresionantes paisajes de los Alpes con sus lagos y pueblos de montaña, y la tradicional región de Appenzell con su cultura, gastronomía y actividades al aire libre.\n\nUn viaje perfecto para quienes buscan optimizar su tiempo en Suiza y disfrutar de la mayor variedad de experiencias, desde la cultura urbana hasta la naturaleza más impresionante y las tradiciones más auténticas, todo en un paquete a precio especial.",
      duration: "3 días",
      location: "Zúrich, Alpes y Appenzell, Suiza",
      coverImage: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
      images: [
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
        "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
      ],
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d694201.8934005622!2d7.784759770664349!3d46.97880721100908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64ef6f596d61%3A0x5c56b5110fcb7b15!2sSuiza!5e0!3m2!1ses!2ses!4v1671536478405!5m2!1ses!2ses",
      lat: 47.0002,
      lng: 8.0143,
      plans: [
        {
          id: "pack-standard",
          name: "Pack Promocional 3 Tours",
          regularPrice: 2550.00,
          discountPrice: 1850.00,
          description: "Tres tours privados consecutivos: Zúrich, Alpes y Appenzell. Incluye entradas, guía experto y traslados.",
          type: "privado",
          maxPeople: 4,
          isPromoted: true
        },
        {
          id: "pack-foto",
          name: "Pack 3 Tours + Fotógrafo",
          regularPrice: 3300.00,
          discountPrice: 2800.00,
          description: "El pack completo con sesión fotográfica profesional para capturar tus momentos favoritos durante los tres días.",
          type: "privado-foto",
          maxPeople: 4
        }
      ],
      itineraryStops: [
        {
          id: "day1-zurich",
          title: "Día 1: Tour por Zúrich",
          duration: "8 horas",
          description: "Comenzamos nuestro recorrido en Zúrich con una visita a las impresionantes Cataratas del Rin, las más grandes de Europa. Continuamos con un paseo a pie por el casco histórico de Zúrich, descubriendo sus monumentos, calles adoquinadas y la famosa Bahnhofstrasse. Tras una pausa para el almuerzo, visitamos la Fábrica de Chocolate Lindt para conocer el fascinante proceso de elaboración del chocolate suizo y disfrutar de deliciosas degustaciones.",
          imageUrl: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
          rating: 4.9,
          reviewCount: 1245,
          includesEntry: true
        },
        {
          id: "day2-alps",
          title: "Día 2: Tour por los Alpes Suizos",
          duration: "9 horas",
          description: "El segundo día nos adentramos en la majestuosidad de los Alpes Suizos. Comenzamos en el Lago Lungern con sus aguas turquesas, seguimos hacia las Cataratas de Giessbach con su impresionante cascada de 14 etapas. Después visitamos Grindelwald, un encantador pueblo alpino con opción de subir en teleférico para disfrutar de vistas panorámicas. Terminamos el día en el valle de Lauterbrunnen, conocido por sus 72 cascadas y sus acantilados verticales.",
          imageUrl: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
          rating: 4.9,
          reviewCount: 956,
          includesEntry: true
        },
        {
          id: "day3-appenzell",
          title: "Día 3: Tour por Appenzell",
          duration: "10 horas",
          description: "El último día exploramos la tradicional región de Appenzell. Comenzamos con una divertida actividad en el tobogán alpino de Kronberg Schlitteln, seguimos con un recorrido por el pintoresco pueblo de Appenzell con sus casas decoradas. Visitamos la cervecería artesanal Brauerei Locher para conocer el proceso de elaboración de la cerveza local y disfrutar de una degustación. Tras una auténtica fondue suiza, concluimos en el Chocolarium aprendiendo sobre el chocolate suizo.",
          imageUrl: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
          rating: 4.8,
          reviewCount: 678,
          includesEntry: true
        }
      ]
    }
  };

  return toursData[tourId];
};

// Componente principal
const TourDetail = ({ tourId: propsTourId }: { tourId?: string }) => {
  const { tourId: paramsTourId } = useParams();
  const id = propsTourId || paramsTourId;
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("info");
  const [selectedPlan, setSelectedPlan] = useState<TourPlan | null>(null);
  
  // Obtener los datos del tour
  const tourData = id ? getTourData(id) : undefined;
  
  // Si no se encuentra el tour, redireccionar a la página de tours
  useEffect(() => {
    if (!tourData && id) {
      navigate("/tours");
    }
  }, [tourData, id, navigate]);

  // Asegurar desplazamiento al principio cuando se carga la página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  
  if (!tourData) {
    return null;
  }

  const handleGoBack = () => {
    navigate(-1);
  };
  
  const handleBookNow = (plan: TourPlan) => {
    setSelectedPlan(plan);
    setActiveTab("reserva");
    
    // Scroll to booking form
    setTimeout(() => {
      document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Helmet>
        <title>{tourData.title} | Descubre Suiza</title>
        <meta name="description" content={tourData.description.substring(0, 160)} />
      </Helmet>
      
      {/* Breadcrumb y Botón de regreso */}
      <div className="flex items-center mb-6">
        <Button 
          variant="ghost" 
          onClick={handleGoBack} 
          className="group text-gray-600 hover:text-red-600"
        >
          <ChevronLeft className="h-4 w-4 mr-1 group-hover:text-red-600" />
          <span>Volver</span>
        </Button>
      </div>
      
      {/* Título y descripción breve */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{tourData.title}</h1>
        <p className="text-xl text-gray-600 mb-4">{tourData.subtitle}</p>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1 text-gray-500" />
            <span>{tourData.duration}</span>
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1 text-gray-500" />
            <span>{tourData.location}</span>
          </div>
        </div>
      </div>
      
      {/* Imágenes del tour */}
      <TourImages images={tourData.images} title={tourData.title} />
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="col-span-1 lg:col-span-2">
          {/* Tabs de navegación */}
          <Tabs 
            defaultValue="info" 
            value={activeTab} 
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="info" className="text-base">Información</TabsTrigger>
              <TabsTrigger value="itinerario" id="itinerario" className="text-base">Itinerario</TabsTrigger>
              <TabsTrigger value="mapa" className="text-base">Mapa</TabsTrigger>
            </TabsList>
            
            <TabsContent value="info" className="mt-0">
              <div className="prose max-w-none">
                <h2 className="text-2xl font-bold mb-4">Detalles del Tour</h2>
                <div className="whitespace-pre-line">
                  {tourData.description.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
              
              <TourPricing 
                plans={tourData.plans} 
                tourId={tourData.id} 
                tourTitle={tourData.title} 
              />
            </TabsContent>
            
            <TabsContent value="itinerario" className="mt-0">
              <TourItinerary stops={tourData.itineraryStops} />
            </TabsContent>
            
            <TabsContent value="mapa" className="mt-0">
              <h2 className="text-2xl font-bold mb-4">Ubicación</h2>
              <div className="bg-gray-100 rounded-lg overflow-hidden aspect-video">
                {tourData.lat && tourData.lng ? (
                  <TourMap 
                    lat={tourData.lat} 
                    lng={tourData.lng} 
                    zoom={10} 
                    locations={[]} 
                  />
                ) : (
                  <iframe 
                    src={tourData.mapUrl} 
                    className="w-full h-full border-0" 
                    allowFullScreen={true} 
                    loading="lazy"
                    title={`Mapa de ${tourData.title}`}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Formulario de reserva */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-20" id="booking-form">
            <h2 className="text-xl font-bold mb-4">Reserva ahora</h2>
            {selectedPlan ? (
              <TourBookingForm 
                tourId={tourData.id} 
                tourTitle={tourData.title}
                planId={selectedPlan.id}
                planName={selectedPlan.name}
                price={selectedPlan.discountPrice}
              />
            ) : (
              <div>
                <p className="text-gray-600 mb-4">
                  Selecciona un plan para comenzar tu reserva:
                </p>
                <div className="space-y-3">
                  {tourData.plans.map((plan) => (
                    <div key={plan.id} className="p-3 border rounded-lg hover:border-red-200 transition-colors">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{plan.name}</p>
                          <p className="text-gray-600">CHF {plan.discountPrice.toFixed(2)}</p>
                        </div>
                        <Button 
                          onClick={() => handleBookNow(plan)}
                          className="bg-red-600 hover:bg-red-700 text-white"
                        >
                          <Calendar className="mr-2 h-4 w-4" /> Reservar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default TourDetail;
