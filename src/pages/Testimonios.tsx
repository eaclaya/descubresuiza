import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  comment: string;
  rating: number;
  image: string;
}

const Testimonios = () => {
  const { t } = useTranslation();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      name: "Elena Martínez",
      title: "Barcelona, España",
      comment: "¡Increíble experiencia con Descubre Suiza! El tour por los Alpes fue espectacular, y nuestro guía, Juan, hizo que cada momento fuera inolvidable. ¡100% recomendado!",
      rating: 5,
      image: "/lovable-uploads/4999a95a-9579-409c-8975-4515953a587f.png"
    },
    {
      id: 2,
      name: "Hans Müller",
      title: "Berlin, Alemania",
      comment: "Die Tour durch Zürich war fantastisch! Alles war perfekt organisiert, und die Sehenswürdigkeiten waren atemberaubend. Vielen Dank für die tolle Erfahrung!",
      rating: 4,
      image: "/lovable-uploads/61999999-9999-4999-8999-999999999999.png"
    },
    {
      id: 3,
      name: "Sophie Dubois",
      title: "Paris, France",
      comment: "La visite de la chocolaterie était un vrai délice! Les enfants ont adoré, et nous aussi. Merci pour cette journée gourmande et amusante!",
      rating: 5,
      image: "/lovable-uploads/59999999-9999-4999-8999-999999999999.png"
    },
    {
      id: 4,
      name: "Giovanni Rossi",
      title: "Roma, Italia",
      comment: "Il tour privato di Lucerna è stato un sogno! La città è bellissima, e la nostra guida, Marco, è stata gentilissima e preparata. Un'esperienza indimenticabile!",
      rating: 5,
      image: "/lovable-uploads/79999999-9999-4999-8999-999999999999.png"
    },
    {
      id: 5,
      name: "Emily White",
      title: "London, UK",
      comment: "The Swiss Alps tour was absolutely breathtaking! Our guide, Sarah, was incredibly knowledgeable and made the experience truly special. Highly recommend!",
      rating: 5,
      image: "/lovable-uploads/89999999-9999-4999-8999-999999999999.png"
    }
  ]);

  return (
    <PageLayout>
      <Helmet>
        <title>Testimonios de Clientes | Descubre Suiza</title>
        <meta name="description" content="Lee las experiencias reales de nuestros clientes que han disfrutado de tours únicos por Suiza con Descubre Suiza." />
        <meta property="og:title" content="Testimonios de Clientes | Descubre Suiza" />
        <meta property="og:description" content="Lee las experiencias reales de nuestros clientes que han disfrutado de tours únicos por Suiza con Descubre Suiza." />
        <meta property="og:image" content="URL_DE_LA_IMAGEN_DESTACADA" />
        <meta name="twitter:title" content="Testimonios de Clientes | Descubre Suiza" />
        <meta name="twitter:description" content="Lee las experiencias reales de nuestros clientes que han disfrutado de tours únicos por Suiza con Descubre Suiza." />
        <meta name="twitter:image" content="URL_DE_LA_IMAGEN_DESTACADA" />
      </Helmet>

      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-8">
            {t('testimonials.title')}
          </h1>
          <p className="text-gray-600 text-center mb-12">
            {t('testimonials.subtitle')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                className="bg-gray-50 rounded-lg shadow-md p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-4">
                  <Avatar className="w-12 h-12 mr-4">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                    <p className="text-gray-500 text-sm">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{testimonial.comment}</p>
                <div className="flex items-center">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </PageLayout>
  );
};

export default Testimonios;
