import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar } from "lucide-react";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import BookingForm from "../components/BookingForm";
import { SITE_DOMAIN } from "../utils/constants";
import { Button } from "@/components/ui/button";

interface Tour {
  id: string;
  title: string;
  slug: string;
  duration: string;
  price: number;
  oldPrice?: number;
  description: string;
  featuredImage: {
    url: string;
    alt: string;
  };
  gallery: {
    url: string;
    alt: string;
  }[];
  itinerary: {
    day: string;
    description: string;
  }[];
  included: string[];
  notIncluded: string[];
  meetingPoint: string;
  startTime: string;
  additionalInfo: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  reviews: {
    author: string;
    comment: string;
    rating: number;
    date: string;
  }[];
}

const TourDetail = ({ tourId, makeStickyBookingForm }: { tourId?: string, makeStickyBookingForm?: boolean }) => {
  const { slug } = useParams<{ slug?: string }>();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  const [isBookingFormSticky, setIsBookingFormSticky] = useState(false);

  useEffect(() => {
    const fetchTour = async () => {
      setLoading(true);
      try {
        const apiUrl = process.env.NODE_ENV === 'development'
          ? 'http://localhost:3000/api/tours'
          : `${SITE_DOMAIN}/api/tours`;

        const response = await fetch(`${apiUrl}/${tourId || slug}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTour(data);
      } catch (error) {
        console.error("Could not fetch tour:", error);
        toast.error("Error al cargar el tour. Por favor, inténtalo de nuevo más tarde.", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [slug, tourId]);

  useEffect(() => {
    const handleScroll = () => {
      if (bookingFormRef.current) {
        const rect = bookingFormRef.current.getBoundingClientRect();
        const shouldBeSticky = rect.top <= 80; // Adjust 80 to your header's height
        setIsBookingFormSticky(shouldBeSticky);
      }
    };

    if (makeStickyBookingForm) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }

  }, [makeStickyBookingForm]);

  if (loading) {
    return <div className="text-center py-10">Cargando...</div>;
  }

  if (!tour) {
    return <div className="text-center py-10">Tour no encontrado.</div>;
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": tour.title,
    "image": tour.featuredImage.url,
    "description": tour.description,
    "sku": tour.id,
    "brand": "Descubre Suiza",
    "offers": {
      "@type": "Offer",
      "url": `${SITE_DOMAIN}/tours/${tour.slug}`,
      "priceCurrency": "CHF",
      "price": tour.price,
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Descubre Suiza"
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description} />
        <link rel="canonical" href={`${SITE_DOMAIN}/tours/${tour.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">{tour.title}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Calendar className="w-4 h-4" />
              <span>Duración: {tour.duration}</span>
            </div>
            <img src={tour.featuredImage.url} alt={tour.featuredImage.alt} className="rounded-lg shadow-md mb-4" />

            <div className="flex flex-wrap items-center gap-4 mt-4">
              {tour.oldPrice && (
                <div className="text-red-600 font-bold text-lg">
                  CHF {tour.price}
                </div>
              )}
              {tour.oldPrice && (
                <div className="text-gray-500 line-through">
                  Antes: CHF {tour.oldPrice}
                </div>
              )}

              <a 
                href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-sm bg-white border border-gray-200 rounded-md px-3 py-2 hover:bg-gray-50 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600" fill="currentColor">
                  <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
                </svg>
                <span>Ver en TripAdvisor</span>
              </a>
            </div>

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Descripción</h2>
            <p className="text-gray-600 leading-relaxed">{tour.description}</p>

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Itinerario</h2>
            {tour.itinerary.map((item, index) => (
              <div key={index} className="mb-4">
                <h3 className="font-semibold text-gray-700">{item.day}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Qué incluye</h2>
            <ul className="list-disc list-inside text-gray-600">
              {tour.included.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">No incluye</h2>
            <ul className="list-disc list-inside text-gray-600">
              {tour.notIncluded.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Punto de encuentro</h2>
            <p className="text-gray-600">{tour.meetingPoint}</p>

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Hora de inicio</h2>
            <p className="text-gray-600">{tour.startTime}</p>

            <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Información adicional</h2>
            <p className="text-gray-600 leading-relaxed">{tour.additionalInfo}</p>

            {tour.faqs && tour.faqs.length > 0 && (
              <>
                <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Preguntas Frecuentes</h2>
                {tour.faqs.map((faq, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold text-gray-700">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </>
            )}

            {tour.reviews && tour.reviews.length > 0 && (
              <>
                <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-3">Reseñas</h2>
                {tour.reviews.map((review, index) => (
                  <div key={index} className="mb-4 p-4 bg-gray-50 rounded-md shadow-sm">
                    <div className="font-semibold text-gray-700">{review.author}</div>
                    <div className="text-gray-600">
                      {Array.from({ length: review.rating }, (_, i) => <span key={i}>⭐</span>)}
                    </div>
                    <div className="text-gray-600">{review.comment}</div>
                    <div className="text-gray-500 text-sm">
                      {format(parseISO(review.date), 'dd MMMM yyyy', { locale: es })}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          <div ref={bookingFormRef} className={`lg:sticky top-20 ${isBookingFormSticky ? 'shadow-lg rounded-md' : ''}`}>
            <BookingForm tourId={tour.id} tourPrice={tour.price} />
          </div>
        </div>
      </div>
    </>
  );
};

export default TourDetail;
