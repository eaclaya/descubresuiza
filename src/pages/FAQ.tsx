
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/PageLayout";
import { useTranslation } from 'react-i18next';

const FAQ = () => {
  const { t } = useTranslation('faq');

  const faqs = [
    {
      question: t('faq.cancellation.question'),
      answer: t('faq.cancellation.answer')
    },
    {
      question: t('faq.languages.question'),
      answer: t('faq.languages.answer')
    },
    {
      question: t('faq.pricing.question'),
      answer: t('faq.pricing.answer')
    },
    {
      question: t('faq.booking.question'),
      answer: t('faq.booking.answer')
    },
    {
      question: t('faq.safety.question'),
      answer: t('faq.safety.answer')
    },
    {
      question: t('faq.preparation.question'),
      answer: t('faq.preparation.answer')
    },
    {
      question: t('faq.private.question'),
      answer: t('faq.private.answer')
    },
    {
      question: t('faq.covid.question'),
      answer: t('faq.covid.answer')
    },
    {
      question: t('faq.custom.question'),
      answer: t('faq.custom.answer')
    },
    {
      question: t('faq.contact.question'),
      answer: t('faq.contact.answer')
    }
  ];

  return (
    <PageLayout>
      <Helmet>
        <title>{t('faq.meta.title')}</title>
        <meta
          name="description"
          content={t('faq.meta.description')}
        />
      </Helmet>

      <div className="min-h-screen bg-white">
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
                {t('faq.title')}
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
