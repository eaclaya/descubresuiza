
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function ServicesFeatures() {
  return (
    <>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Por qué elegirnos
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Nuestra experiencia y dedicación hacen que cada servicio que ofrecemos sea de la más alta calidad.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "Guías certificados",
            description: "Nuestros guías son profesionales certificados con amplio conocimiento de la historia, cultura y geografía de Suiza.",
          },
          {
            title: "Vehículos premium",
            description: "Flota de vehículos Mercedes-Benz con todas las comodidades para hacer de tu viaje una experiencia placentera.",
          },
          {
            title: "Flexibilidad total",
            description: "Adaptamos nuestros servicios a tus necesidades específicas, ofreciendo opciones personalizadas.",
          },
          {
            title: "Multilingüe",
            description: "Ofrecemos nuestros servicios en español, inglés, alemán y francés para una comunicación sin barreras.",
          },
          {
            title: "Atención 24/7",
            description: "Asistencia disponible a cualquier hora para resolver cualquier duda o imprevisto durante tu estancia.",
          },
          {
            title: "Experiencia local",
            description: "Conocemos Suiza como la palma de nuestra mano, lo que nos permite mostrarte lugares fuera de las rutas turísticas.",
          },
        ].map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <div className="rounded-full bg-green-100 p-3 w-12 h-12 mb-4 flex items-center justify-center">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
