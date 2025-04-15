
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const ReviewsSection = () => {
  const { t, getLocalizedPath } = useLanguage();
  
  // Array de reviews de muestra
  const reviews = [
    {
      id: 1,
      name: "María González",
      avatar: "/lovable-uploads/c078f6d6-8767-4114-9860-33eda30cd98d.jpg",
      country: "España",
      rating: 5,
      comment: "Increíble experiencia con nuestro guía Carlos. Zúrich y las Cataratas del Rin son impresionantes. Totalmente recomendable.",
      tourName: "Tour de Zúrich",
    },
    {
      id: 2,
      name: "Roberto Leone",
      avatar: "/lovable-uploads/8497c8aa-b91b-4215-a6ad-975a8dc8e0db.jpg",
      country: "Italia",
      rating: 5,
      comment: "Grindelwald y los Alpes suizos son una maravilla. Excelente servicio, vehículo cómodo y un día perfecto.",
      tourName: "Tour de los Alpes",
    },
    {
      id: 3,
      name: "Sophie Martin",
      avatar: "/lovable-uploads/2670f8fd-4192-478c-9acb-80b8c599c04f.jpg",
      country: "Francia",
      rating: 5,
      comment: "Appenzell es un pueblo encantador. La fábrica de chocolate fue lo mejor. Una experiencia fantástica y auténtica.",
      tourName: "Tour de Appenzell",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('reviews.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('reviews.discover') || "Descubre lo que nuestros clientes opinan sobre su experiencia con nosotros"}
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reviews.map((review) => (
            <motion.div key={review.id} variants={itemVariants}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12 border-2 border-red-100">
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-gray-900">{review.name}</h3>
                      <p className="text-sm text-gray-500">{review.country}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} 
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-500">{review.rating}/5</span>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{review.comment}</p>
                  <p className="text-sm text-gray-500">{review.tourName}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-12">
          <Button variant="outline" className="group" asChild>
            <Link to={getLocalizedPath("/testimonios")}>
              {t('reviews.readMore')}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
