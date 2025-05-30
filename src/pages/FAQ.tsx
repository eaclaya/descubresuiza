
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/PageLayout";

const FAQ = () => {
  const faqs = [
    {
      question: "What is your cancellation policy?",
      answer: "We offer a flexible cancellation policy:\n\n- Cancel up to 24 hours before: full refund\n- Less than 24 hours: no refund\n\nFor special cases (illness, etc.), please contact us so we can evaluate your situation."
    },
    {
      question: "In which languages are tours offered?",
      answer: "We have multilingual guides who speak Spanish, English, French, Italian, and Arabic. Let us know your language preference when booking."
    },
    {
      question: "What does the tour price include?",
      answer: "Prices typically include transportation, accommodation (for multi-day tours), entry tickets to attractions, and a tour guide. See each tour's description for specific details."
    },
    {
      question: "How can I book a tour?",
      answer: "You can book directly through our website. Select your desired tour, choose the date and number of participants, and follow the steps to complete your reservation."
    },
    {
      question: "Is it safe to travel in Switzerland?",
      answer: "Switzerland is one of the safest countries in the world. Nevertheless, we recommend taking basic precautions, such as taking care of your belongings and following safety guidance."
    },
    {
      question: "What should I bring to a tour?",
      answer: "We recommend bringing comfortable clothing suitable for the weather, appropriate footwear for walking, sunscreen, a hat, sunglasses, and a water bottle. Don't forget your camera to capture the best moments."
    },
    {
      question: "Do you offer private tours?",
      answer: "Yes, we offer private tours tailored to your needs and preferences. Contact us for more information and to request a personalized quote."
    },
    {
      question: "What safety measures are implemented due to COVID-19?",
      answer: "We have implemented additional safety protocols to protect our clients and guides, including the use of face masks, regular vehicle disinfection, and compliance with social distancing guidelines."
    },
    {
      question: "Can I request a custom tour?",
      answer: "Absolutely! We specialize in creating unique, personalized experiences. Just contact us with your ideas and we will take care of the rest."
    },
    {
      question: "How can I contact you if I have a question?",
      answer: "You can contact us through our online contact form, by email at info@descubresuiza.com, or by phone at +41766242662. We're here to help you!"
    }
  ];

  return (
    <PageLayout>
      <Helmet>
        <title>Frequently Asked Questions | Discover Switzerland</title>
        <meta
          name="description"
          content="Find answers to the most common questions about our tours and services in Switzerland. Information about bookings, cancellations, languages and more."
        />
      </Helmet>

      <div className="min-h-screen bg-white">
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
                Frequently Asked Questions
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
    </PageLayout>
  );
};

export default FAQ;
