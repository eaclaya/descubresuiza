import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CalendarCheck, MapPin } from "lucide-react";
import TourItinerary from "@/components/tours/TourItinerary";
import TourPricing from "@/components/tours/TourPricing";
import ImageGallery from "@/components/ImageGallery";
import ReviewSection from "@/components/ReviewSection";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface TourData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  location: string;
  rating: number;
  reviewsCount: number;
  images: string[];
  highlights: string[];
  plans: any[];
  itinerary: any[];
  reviews: any[];
}

const TourDetail: React.FC = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const tourData = getTourData(tourId);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tourId]);
  
  if (!tourData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Tour no encontrado</h1>
        <p>Lo sentimos, pero el tour que estás buscando no existe.</p>
      </div>
    );
  }
  
  const { 
    title, 
    subtitle, 
    description, 
    duration, 
    location, 
    rating, 
    reviewsCount, 
    images, 
    highlights, 
    plans, 
    itinerary, 
    reviews 
  } = tourData;
  
  const renderHighlights = () => {
    return highlights.map((highlight, index) => (
      <li key={index} className="text-gray-700">
        {highlight}
      </li>
    ));
  };
  
  const getTourData = (tourId: string | undefined) => {
    if (tourId === "zurich") {
      return {
        id: "zurich",
        title: "Tour de Zúrich",
        subtitle: "Descubre la joya de Suiza con un guía local",
        description: "Explora la vibrante ciudad de Zúrich y las majestuosas Cataratas del Rin en una excursión inolvidable. Sumérgete en la historia, la cultura y la belleza natural de Suiza con nuestros expertos guías locales.",
        duration: "8 horas",
        location: "Zúrich y Cataratas del Rin",
        rating: 5.0,
        reviewsCount: 85,
        images: [
          "/lovable-uploads/1a84b3b6-4ac0-4ae1-9f11-701d61106e8d.png",
          "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
          "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
          "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png"
        ],
        highlights: [
          "Visita guiada por el centro histórico de Zúrich",
          "Impresionantes vistas de las Cataratas del Rin",
          "Transporte cómodo y seguro con recogida en el hotel",
          "Guías locales expertos en español, inglés y alemán"
        ],
        plans: [
          {
            id: "standard",
            name: "Tour Estándar",
            regularPrice: 190,
            discountPrice: 180,
            description: "Tour de 8 horas por Zúrich y las Cataratas del Rin con guía en español, inglés o alemán.",
            type: "grupal",
            maxPeople: 8,
            isPromoted: true
          },
          {
            id: "privado",
            name: "Tour Privado",
            regularPrice: 450,
            discountPrice: 400,
            description: "Tour privado de 8 horas por Zúrich y las Cataratas del Rin con guía exclusivo en español, inglés o alemán.",
            type: "privado",
            maxPeople: 6
          },
          {
            id: "privado-foto",
            name: "Tour Privado + Fotógrafo",
            regularPrice: 600,
            discountPrice: 550,
            description: "Tour privado de 8 horas por Zúrich y las Cataratas del Rin con guía exclusivo y fotógrafo profesional.",
            type: "privado-foto",
            maxPeople: 6
          }
        ],
        itinerary: [
          {
            id: "rhine-falls",
            title: "Cataratas del Rin",
            duration: "2 horas",
            description: "Visita las cataratas más grandes de Europa y maravíllate con su impresionante caudal y belleza natural.",
            imageUrl: "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
            rating: 4.8,
            reviewCount: 62,
            includesEntry: true
          },
          {
            id: "zurich-city",
            title: "Casco Histórico de Zúrich",
            duration: "3 horas",
            description: "Recorre las encantadoras calles del casco antiguo, descubre sus monumentos históricos y disfruta de la animada vida de la ciudad.",
            imageUrl: "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
            rating: 5.0,
            reviewCount: 78,
            includesEntry: false
          },
          {
            id: "lindt-factory",
            title: "Fábrica de Chocolate Lindt",
            duration: "2 horas",
            description: "Sumérgete en el mundo del chocolate suizo, aprende sobre su proceso de elaboración y degusta deliciosas creaciones.",
            imageUrl: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
            rating: 4.9,
            reviewCount: 55,
            includesEntry: true
          }
        ],
        reviews: [
          {
            id: "rev1",
            author: "María Rodríguez",
            rating: 5,
            comment: "¡Una experiencia inolvidable! El guía fue muy amable y nos mostró los rincones más bonitos de Zúrich. Las Cataratas del Rin son impresionantes.",
            date: "Julio 2023"
          },
          {
            id: "rev2",
            author: "John Smith",
            rating: 4,
            comment: "Great tour! The guide was very knowledgeable and the chocolate factory was a highlight. I would recommend this tour to anyone visiting Zurich.",
            date: "Agosto 2023"
          },
          {
            id: "rev3",
            author: "Sophie Müller",
            rating: 5,
            comment: "Wir hatten eine fantastische Tour! Der Reiseleiter war sehr freundlich und hat uns viele interessante Fakten über Zürich erzählt. Sehr empfehlenswert!",
            date: "Septiembre 2023"
          }
        ]
      };
    }
    
    if (tourId === "alpes") {
      return {
        id: "alpes",
        title: "Tour por los Alpes Suizos",
        subtitle: "Descubre la majestuosidad de los Alpes Suizos",
        description: "Embárcate en una aventura inolvidable a través de los impresionantes paisajes alpinos de Suiza. Visita Interlaken, Grindelwald y Lauterbrunnen, y déjate cautivar por la belleza natural de los Alpes.",
        duration: "10 horas",
        location: "Interlaken, Grindelwald, Lauterbrunnen",
        rating: 4.9,
        reviewsCount: 67,
        images: [
          "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png",
          "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
          "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
          "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png"
        ],
        highlights: [
          "Impresionantes vistas de los picos alpinos Eiger, Mönch y Jungfrau",
          "Visita a los encantadores pueblos de Interlaken y Grindelwald",
          "Excursión al valle de Lauterbrunnen con sus 72 cascadas",
          "Transporte cómodo y seguro con recogida en el hotel"
        ],
        plans: [
          {
            id: "standard",
            name: "Tour Estándar",
            regularPrice: 260,
            discountPrice: 250,
            description: "Tour de 10 horas por los Alpes Suizos con guía en español, inglés o alemán.",
            type: "grupal",
            maxPeople: 8,
            isPromoted: true
          },
          {
            id: "privado",
            name: "Tour Privado",
            regularPrice: 550,
            discountPrice: 500,
            description: "Tour privado de 10 horas por los Alpes Suizos con guía exclusivo en español, inglés o alemán.",
            type: "privado",
            maxPeople: 6
          },
          {
            id: "privado-foto",
            name: "Tour Privado + Fotógrafo",
            regularPrice: 700,
            discountPrice: 650,
            description: "Tour privado de 10 horas por los Alpes Suizos con guía exclusivo y fotógrafo profesional.",
            type: "privado-foto",
            maxPeople: 6
          }
        ],
        itinerary: [
          {
            id: "interlaken",
            title: "Interlaken",
            duration: "2 horas",
            description: "Explora la ciudad de Interlaken, ubicada entre dos lagos y rodeada de impresionantes montañas.",
            imageUrl: "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
            rating: 4.7,
            reviewCount: 45,
            includesEntry: false
          },
          {
            id: "grindelwald",
            title: "Grindelwald",
            duration: "3 horas",
            description: "Visita el encantador pueblo de Grindelwald, conocido por sus impresionantes vistas del Eiger, Mönch y Jungfrau.",
            imageUrl: "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png",
            rating: 4.9,
            reviewCount: 58,
            includesEntry: false
          },
          {
            id: "lauterbrunnen",
            title: "Lauterbrunnen",
            duration: "3 horas",
            description: "Descubre el valle de Lauterbrunnen, famoso por sus 72 cascadas y sus impresionantes paisajes.",
            imageUrl: "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
            rating: 5.0,
            reviewCount: 62,
            includesEntry: false
          }
        ],
        reviews: [
          {
            id: "rev1",
            author: "Laura Pérez",
            rating: 5,
            comment: "¡Un tour espectacular! Los paisajes son increíbles y el guía fue muy amable y atento. Recomiendo este tour a todos los que visiten Suiza.",
            date: "Junio 2023"
          },
          {
            id: "rev2",
            author: "Michael Brown",
            rating: 4,
            comment: "The tour was amazing! The views were breathtaking and the guide was very informative. I would definitely recommend this tour to anyone visiting Switzerland.",
            date: "Julio 2023"
          },
          {
            id: "rev3",
            author: "Isabelle Dubois",
            rating: 5,
            comment: "Une excursion magnifique! Les paysages sont à couper le souffle et le guide était très sympathique et compétent. Je recommande vivement cette excursion à tous ceux qui visitent la Suisse.",
            date: "Agosto 2023"
          }
        ]
      };
    }
    
    if (tourId === "appenzell") {
      return {
        id: "appenzell",
        title: "Tour de Appenzell",
        subtitle: "Descubre la auténtica Suiza rural",
        description: "Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell. Visita Kronberg Schlitteln, Brauerei Locher y el Chocolarium.",
        duration: "9 horas",
        location: "Appenzell",
        rating: 4.8,
        reviewsCount: 29,
        images: [
          "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
          "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
          "/lovable-uploads/1a84b3b6-4ac0-4ae1-9f11-701d61106e8d.png",
          "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png"
        ],
        highlights: [
          "Emocionante paseo en el tobogán alpino Kronberg Schlitteln",
          "Visita a la tradicional cervecería Brauerei Locher",
          "Deliciosa degustación de chocolate en el Chocolarium",
          "Recorrido por el pintoresco pueblo de Appenzell"
        ],
        plans: [
          {
            id: "standard",
            name: "Tour Estándar",
            regularPrice: 190,
            discountPrice: 180,
            description: "Tour de 9 horas por Appenzell con guía en español, inglés o alemán.",
            type: "grupal",
            maxPeople: 8,
            isPromoted: true
          },
          {
            id: "privado",
            name: "Tour Privado",
            regularPrice: 450,
            discountPrice: 400,
            description: "Tour privado de 9 horas por Appenzell con guía exclusivo en español, inglés o alemán.",
            type: "privado",
            maxPeople: 6
          },
          {
            id: "privado-foto",
            name: "Tour Privado + Fotógrafo",
            regularPrice: 600,
            discountPrice: 550,
            description: "Tour privado de 9 horas por Appenzell con guía exclusivo y fotógrafo profesional.",
            type: "privado-foto",
            maxPeople: 6
          }
        ],
        itinerary: [
          {
            id: "kronberg",
            title: "Kronberg Schlitteln",
            duration: "2 horas",
            description: "Disfruta de un emocionante paseo en el tobogán alpino Kronberg Schlitteln, con impresionantes vistas panorámicas.",
            imageUrl: "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
            rating: 4.6,
            reviewCount: 22,
            includesEntry: true
          },
          {
            id: "appenzell-village",
            title: "Pueblo de Appenzell",
            duration: "3 horas",
            description: "Recorre las pintorescas calles del pueblo de Appenzell, admira su arquitectura tradicional y sumérgete en su ambiente auténtico.",
            imageUrl: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
            rating: 4.8,
            reviewCount: 28,
            includesEntry: false
          },
          {
            id: "brauerei-locher",
            title: "Brauerei Locher AG",
            duration: "2 horas",
            description: "Visita la cervecería artesanal Brauerei Locher para degustar cervezas locales y conocer el proceso de elaboración.",
            imageUrl: "/lovable-uploads/1a84b3b6-4ac0-4ae1-9f11-701d61106e8d.png",
            rating: 4.7,
            reviewCount: 25,
            includesEntry: true
          },
          {
            id: "chocolarium",
            title: "Chocolarium",
            duration: "2 horas",
            description: "Concluye el día visitando el museo y fábrica del chocolate suizo, donde aprenderás sobre su proceso y disfrutarás de degustaciones.",
            imageUrl: "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
            rating: 4.9,
            reviewCount: 30,
            includesEntry: true
          }
        ],
        reviews: [
          {
            id: "rev1",
            author: "Ana Gómez",
            rating: 5,
            comment: "¡Un tour maravilloso! Appenzell es un lugar encantador y el guía nos mostró los mejores rincones. El Chocolarium es una visita obligada.",
            date: "Agosto 2023"
          },
          {
            id: "rev2",
            author: "Peter Schmidt",
            rating: 4,
            comment: "The tour was great! Appenzell is a beautiful region and the guide was very knowledgeable. I would definitely recommend this tour to anyone visiting Switzerland.",
            date: "Septiembre 2023"
          },
          {
            id: "rev3",
            author: "Marie Dupont",
            rating: 5,
            comment: "Une excursion fantastique! Appenzell est une région magnifique et le guide était très sympathique et compétent. Je recommande vivement cette excursion à tous ceux qui visitent la Suisse.",
            date: "Octubre 2023"
          }
        ]
      };
    }
    
    // Agregamos el caso para el tour pack-promocional
    if (tourId === "pack-promocional") {
      return {
        id: "pack-promocional",
        title: "Pack Promocional 3 Tours Privados – Zúrich, Alpes y Appenzell",
        subtitle: "Descubre lo mejor de Suiza en 3 días inolvidables",
        description: "¡Descubre lo mejor de Suiza en tan solo 3 días con nuestro exclusivo pack promocional! Este paquete está diseñado para ofrecerte una experiencia completa y variada, combinando lo mejor de la ciudad, la majestuosidad de los Alpes y la autenticidad de la Suiza rural en Appenzell.",
        duration: "3 días",
        location: "Zúrich, Alpes Suizos, Appenzell",
        rating: 5.0,
        reviewsCount: 18,
        images: [
          "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png",
          "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
          "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
          "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png"
        ],
        highlights: [
          "3 días de recorrido por los mejores destinos de Suiza",
          "Experiencia completa de ciudad, montaña y tradición rural",
          "Transporte privado y guía personal multilingüe",
          "Entradas incluidas a atracciones principales"
        ],
        plans: [
          {
            id: "pack-standard",
            name: "Pack Promocional 3 Tours",
            regularPrice: 2550,
            discountPrice: 1850,
            description: "3 días de tour privado visitando Zúrich, los Alpes Suizos y Appenzell con guía exclusivo y entradas a las principales atracciones.",
            type: "privado",
            maxPeople: 6,
            isPromoted: true
          },
          {
            id: "pack-photo",
            name: "Pack Promocional + Sesión Fotográfica",
            regularPrice: 3000,
            discountPrice: 2200,
            description: "Todo lo incluido en el pack estándar más un fotógrafo profesional que te acompañará durante los 3 días para capturar cada momento especial.",
            type: "privado-foto",
            maxPeople: 6
          }
        ],
        itinerary: [
          {
            id: "day1-zurich",
            title: "Día 1: Tour por Zúrich",
            duration: "8 horas",
            description: "Iniciamos con las Cataratas del Rin, recorrido a pie por el casco histórico de Zúrich y visita a la Fábrica de Chocolate Lindt con degustaciones incluidas.",
            imageUrl: "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",
            rating: 4.9,
            reviewCount: 42,
            includesEntry: true
          },
          {
            id: "day2-alps",
            title: "Día 2: Tour por los Alpes Suizos",
            duration: "10 horas",
            description: "Visita al Lago Lungern, Cataratas de Giessbach, pueblo alpino de Grindelwald y el impresionante valle de Lauterbrunnen con sus 72 cascadas.",
            imageUrl: "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png",
            rating: 5.0,
            reviewCount: 36,
            includesEntry: true
          },
          {
            id: "day3-appenzell",
            title: "Día 3: Tour por Appenzell",
            duration: "9 horas",
            description: "Experiencia en el tobogán alpino Kronberg Schlitteln, recorrido por el pueblo tradicional de Appenzell, visita a cervecería artesanal Brauerei Locher y al museo del chocolate Chocolarium.",
            imageUrl: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
            rating: 4.8,
            reviewCount: 29,
            includesEntry: true
          }
        ],
        reviews: [
          {
            id: "rev1",
            author: "Familia González",
            rating: 5,
            comment: "¡Una experiencia inolvidable! Los tres días fueron perfectamente organizados y pudimos conocer la diversidad de Suiza en un tiempo récord. Nuestro guía fue muy atento y profesional.",
            date: "Febrero 2023"
          },
          {
            id: "rev2",
            author: "Carlos y Laura",
            rating: 5,
            comment: "Contratamos el pack con fotógrafo y ha sido la mejor inversión. Las fotos son espectaculares y pudimos disfrutar del viaje sin preocuparnos de sacar buenas fotos. El itinerario está perfectamente equilibrado.",
            date: "Octubre 2023"
          },
          {
            id: "rev3",
            author: "Grupo de amigos de Argentina",
            rating: 5,
            comment: "Los tres días fueron increíbles, cada uno con su encanto especial. La combinación de ciudad, Alpes y pueblos tradicionales nos dio una visión completa de Suiza. ¡Altamente recomendable!",
            date: "Enero 2024"
          }
        ]
      };
    }
    
    return null;
  };
  
  return (
    <>
      <Helmet>
        <title>{title} | Descubre Suiza</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={`${title}, tour suiza, excursiones suiza`} />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="text-gray-600">{subtitle}</p>
          </div>
          <Badge variant="outline" className="flex items-center gap-1 py-1">
            <CalendarCheck className="h-3.5 w-3.5" /> {duration}
          </Badge>
        </div>
        
        <ImageGallery images={images} />
        
        <div className="md:grid md:grid-cols-2 md:gap-8 mt-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Descripción General</h2>
            <p className="text-gray-700">{description}</p>
            
            <Separator className="my-4" />
            
            <h3 className="text-xl font-semibold mb-3">Puntos destacados:</h3>
            <ul className="list-disc pl-5">
              {renderHighlights()}
            </ul>
            
            <div className="mt-6 flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-gray-500" />
              <span className="text-gray-700">Ubicación: {location}</span>
            </div>
          </div>
          
          <div>
            <TourPricing plans={plans} tourId={tourId || ''} tourTitle={title} />
          </div>
        </div>
        
        <section id="itinerario">
          <TourItinerary stops={itinerary} />
        </section>
        
        <ReviewSection reviews={reviews} rating={rating} reviewsCount={reviewsCount} />
      </div>
    </>
  );
};

export default TourDetail;
