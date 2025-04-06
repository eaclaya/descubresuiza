
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Preguntas Frecuentes | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Encuentra respuestas a las preguntas más frecuentes sobre nuestros tours y servicios en Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <section className="py-16 bg-gradient-to-b from-red-50 to-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">Preguntas Frecuentes</h1>
            
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-lg">¿Qué idiomas hablan sus guías?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Nuestros guías son multilingües y pueden ofrecer tours en español, inglés, alemán, francés e italiano. Al realizar su reserva, puede indicarnos su preferencia de idioma.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-lg">¿Cómo puedo reservar un tour?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Puede reservar directamente a través de nuestro sitio web seleccionando el tour que desea y siguiendo el proceso de reserva online. También puede contactarnos por correo electrónico a info@descubresuiza.com o por teléfono al +41 XX XXX XX XX para realizar su reserva con la asistencia de nuestro equipo.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-lg">¿Cuál es su política de cancelación?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    <p>Nuestra política de cancelación es la siguiente:</p>
                    <ul className="list-disc pl-6 mt-2">
                      <li>Cancelaciones realizadas más de 30 días antes de la fecha del tour: reembolso completo menos gastos administrativos (5%).</li>
                      <li>Cancelaciones entre 15 y 30 días antes del tour: reembolso del 50%.</li>
                      <li>Cancelaciones realizadas menos de 15 días antes del tour: no hay reembolso.</li>
                    </ul>
                    <p className="mt-2">En caso de circunstancias excepcionales, evaluaremos cada caso individualmente.</p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-lg">¿Incluyen los tours el transporte desde mi hotel?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Sí, la mayoría de nuestros tours incluyen recogida y regreso a su hotel en Zúrich y áreas cercanas. Para otras ubicaciones, puede haber un cargo adicional. Los detalles específicos se indican en la descripción de cada tour.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-lg">¿Qué debo llevar para los tours?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    <p>Recomendamos llevar:</p>
                    <ul className="list-disc pl-6 mt-2">
                      <li>Ropa y calzado cómodos adecuados para caminar</li>
                      <li>Chaqueta impermeable (el clima en Suiza puede cambiar rápidamente)</li>
                      <li>Protector solar y gafas de sol</li>
                      <li>Botella de agua reutilizable</li>
                      <li>Cámara</li>
                      <li>Documento de identidad válido</li>
                    </ul>
                    <p className="mt-2">Para los tours de montaña, proporcionaremos recomendaciones específicas adicionales antes de su viaje.</p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-6">
                  <AccordionTrigger className="text-lg">¿Son adecuados sus tours para personas con movilidad reducida?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Algunos de nuestros tours son adecuados para personas con movilidad reducida, mientras que otros incluyen terrenos más desafiantes. Por favor, contáctenos antes de reservar para que podamos recomendarle los tours más adecuados y realizar las adaptaciones necesarias cuando sea posible.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-7">
                  <AccordionTrigger className="text-lg">¿Cuál es el tamaño de los grupos en sus tours?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Para garantizar una experiencia personalizada y de alta calidad, limitamos nuestros grupos a un máximo de 8 personas. También ofrecemos tours privados para quienes deseen una experiencia exclusiva.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-8">
                  <AccordionTrigger className="text-lg">¿Operan durante todo el año?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Sí, ofrecemos tours durante todo el año. Sin embargo, algunos destinos específicos pueden no estar disponibles en ciertas temporadas debido a condiciones climáticas. Nuestro calendario de tours se actualiza regularmente para reflejar la disponibilidad actual.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-9">
                  <AccordionTrigger className="text-lg">¿Cuáles son los métodos de pago aceptados?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Aceptamos pagos con tarjetas de crédito/débito (Visa, Mastercard, American Express), PayPal y transferencias bancarias. Para tours privados o personalizados, generalmente solicitamos un depósito del 30% para confirmar la reserva.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-10">
                  <AccordionTrigger className="text-lg">¿Ofrecen descuentos para niños?</AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    Sí, ofrecemos descuentos para niños menores de 12 años. Los niños menores de 3 años generalmente viajan gratis cuando van acompañados de un adulto pagante. Los descuentos específicos varían según el tour y se indican en la información de precios.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              
              <div className="mt-12 text-center">
                <p className="text-lg text-gray-700 mb-6">
                  ¿No encuentra respuesta a su pregunta? Contáctenos directamente
                </p>
                <a 
                  href="/contacto" 
                  className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-md transition-colors"
                >
                  Contactar ahora
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default FAQ;
