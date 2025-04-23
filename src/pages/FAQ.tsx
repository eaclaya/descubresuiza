import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const FAQ = () => {
  const faqs = [
    {
      question: "¿Cuál es la política de cancelación?",
      answer: "Ofrecemos una política de cancelación flexible:\n\n- Cancelación hasta 24 horas antes: reembolso completo\n- Menos de 24 horas: no hay reembolso\n\nPara casos especiales (enfermedad, etc.), contáctanos y evaluaremos tu situación."
    },
    {
      question: "¿En qué idiomas ofrecen los tours?",
      answer: "Contamos con guías turísticos multilingües que hablan español, inglés, francés, italiano y árabe. Indica tu preferencia de idioma al reservar."
    },
    {
      question: "¿Qué incluye el precio del tour?",
      answer: "El precio generalmente incluye transporte, alojamiento (si es un tour de varios días), entradas a atracciones y guía turístico. Los detalles específicos se encuentran en la descripción de cada tour."
    },
    {
      question: "¿Cómo puedo reservar un tour?",
      answer: "Puedes reservar directamente a través de nuestro sitio web. Selecciona el tour deseado, elige la fecha y el número de participantes, y sigue los pasos para completar la reserva."
    },
    {
      question: "¿Es seguro viajar en Suiza?",
      answer: "Suiza es uno de los países más seguros del mundo. Sin embargo, recomendamos tomar precauciones básicas, como cuidar tus pertenencias y seguir las indicaciones de seguridad."
    },
    {
      question: "¿Qué debo llevar a un tour?",
      answer: "Recomendamos llevar ropa cómoda y adecuada para el clima, calzado apropiado para caminar, protector solar, sombrero, gafas de sol y una botella de agua. No olvides tu cámara para capturar los mejores momentos."
    },
    {
      question: "¿Ofrecen tours privados?",
      answer: "Sí, ofrecemos tours privados diseñados a medida para tus necesidades y preferencias. Contáctanos para más información y para solicitar un presupuesto personalizado."
    },
    {
      question: "¿Qué medidas de seguridad están implementadas debido al COVID-19?",
      answer: "Hemos implementado medidas de seguridad adicionales para proteger a nuestros clientes y guías, incluyendo el uso de mascarillas, la desinfección regular de vehículos y el cumplimiento de las normas de distanciamiento social."
    },
    {
      question: "¿Puedo solicitar un tour personalizado?",
      answer: "¡Por supuesto! Nos especializamos en crear experiencias únicas y personalizadas. Simplemente contáctanos con tus ideas y nosotros nos encargaremos del resto."
    },
    {
      question: "¿Cómo puedo contactarlos si tengo alguna pregunta?",
      answer: "Puedes contactarnos a través de nuestro formulario de contacto en el sitio web, por correo electrónico a info@descubresuiza.com, o por teléfono al +41 123 456 789. ¡Estamos aquí para ayudarte!"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Preguntas Frecuentes | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Encuentra respuestas a las preguntas más frecuentes sobre nuestros tours y servicios en Suiza. Información sobre reservas, cancelaciones, idiomas y más." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Preguntas Frecuentes
            </h1>
            
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 whitespace-pre-wrap">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FAQ;
