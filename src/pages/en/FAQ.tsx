
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const FAQ = () => {
  const faqs = [{
    question: "What is your cancellation policy?",
    answer: "We offer a flexible cancellation policy:\n\n- Cancellation up to 24 hours before: full refund\n- Less than 24 hours: no refund\n\nFor special cases (illness, etc.), please contact us and we will evaluate your situation."
  }, {
    question: "In what languages do you offer tours?",
    answer: "We have multilingual tour guides who speak Spanish, English, French, Italian, and Arabic. Please indicate your language preference when booking."
  }, {
    question: "What does the tour price include?",
    answer: "The price generally includes transportation, accommodation (for multi-day tours), entrance fees to attractions, and tour guide. Specific details can be found in each tour description."
  }, {
    question: "How can I book a tour?",
    answer: "You can book directly through our website. Select the desired tour, choose the date and number of participants, and follow the steps to complete the booking."
  }, {
    question: "Is it safe to travel in Switzerland?",
    answer: "Switzerland is one of the safest countries in the world. However, we recommend taking basic precautions, such as looking after your belongings and following safety guidelines."
  }, {
    question: "What should I bring on a tour?",
    answer: "We recommend wearing comfortable clothing appropriate for the weather, suitable walking shoes, sunscreen, hat, sunglasses, and a water bottle. Don't forget your camera to capture the best moments."
  }, {
    question: "Do you offer private tours?",
    answer: "Yes, we offer private tours tailored to your needs and preferences. Contact us for more information and to request a personalized quote."
  }, {
    question: "What safety measures are implemented due to COVID-19?",
    answer: "We have implemented additional safety measures to protect our clients and guides, including the use of masks, regular vehicle disinfection, and compliance with social distancing rules."
  }, {
    question: "Can I request a customized tour?",
    answer: "Absolutely! We specialize in creating unique and personalized experiences. Simply contact us with your ideas and we'll take care of the rest."
  }, {
    question: "How can I contact you if I have any questions?",
    answer: "You can contact us through our website contact form, by email at info@descubresuiza.com, or by phone at +41 123 456 789. We're here to help you!"
  }];
  
  return <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Frequently Asked Questions | Discover Switzerland</title>
        <meta name="description" content="Find answers to the most frequently asked questions about our tours and services in Switzerland. Information about bookings, cancellations, languages, and more." />
        <link rel="canonical" href="https://descubresuiza.com/en/faq" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-4 py-[20px]">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h1>
            
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 whitespace-pre-wrap">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>)}
            </Accordion>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>;
};

export default FAQ;
