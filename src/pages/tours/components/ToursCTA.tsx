
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const ToursCTA = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.h2 
          className="text-3xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          ¿No encuentras el tour perfecto?
        </motion.h2>
        <motion.p 
          className="text-lg mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Podemos diseñar un tour personalizado que se adapte perfectamente a tus intereses, presupuesto y tiempo disponible. Nuestro equipo de guías locales expertos estará encantado de ayudarte.
        </motion.p>
        <motion.div 
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link to="/contacto">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-md">
              Contáctanos para un tour personalizado
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 hover:border-red-700">
            Ver preguntas frecuentes
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
