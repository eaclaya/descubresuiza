
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "@/context/LanguageContext";

const FAQ = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Frequently Asked Questions | Discover Switzerland</title>
        <meta name="description" content="Find answers to the most frequently asked questions about our tours and services in Switzerland. Information about bookings, cancellations, languages, and more." />
        <link rel="canonical" href="https://descubresuiza.com/en/faq" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/faq" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/faq" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/faq" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-4 py-[20px]">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              {t.faq.title}
            </h1>
            
            <Accordion type="single" collapsible className="w-full">
              {t.faq.questions.map((faq, index) => (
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
