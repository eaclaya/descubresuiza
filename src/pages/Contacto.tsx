import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, User, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from '@emailjs/browser';
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";
import PageLayout from "@/components/PageLayout";
import { useEffect } from 'react';
import { useLanguage } from "@/hooks/useLanguage";
import { Helmet } from "react-helmet-async";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().optional(),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

const Contacto = () => {
  const { t, i18n } = useTranslation();
  const [success, setSuccess] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });
  const { currentLanguage } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const canonicalUrl = `https://descubresuiza.com${currentLanguage.code !== 'es' ? '/' + currentLanguage.code : ''}/contacto`;

  function onSubmit(values: z.infer<typeof formSchema>) {
    emailjs.sendForm('service_6xvz0rk', 'template_jll5pcn', formRef.current!, 'cFsVw8t_BVLGjUfCB')
      .then((result) => {
        console.log(result.text);
        toast({
          title: t('contact.form.success'),
          description: t('contact.form.messageSent'),
        });
        setSuccess(true);
        form.reset();
      }, (error) => {
        console.log(error.text);
        toast({
          variant: "destructive",
          title: t('contact.form.error'),
          description: t('contact.form.tryAgain'),
        });
      });
  }

  return (
    <PageLayout>
      <Helmet>
        <title>{t('contact.title')} | Discover Switzerland</title>
        <meta name="description" content={t('contact.metaDescription')} />
        <meta name="keywords" content="contact switzerland tours, swiss travel experts, book switzerland tour, discover switzerland contact" />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Alternative languages - removed German and French */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/contacto" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/contacto" />
      </Helmet>

      <section className="relative py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="lg:flex lg:flex-wrap -mx-4">
            <div className="lg:w-1/2 px-4 mb-12 lg:mb-0">
              <div className="max-w-md">
                <h2 className="text-3xl font-bold mb-4">{t('contact.title')}</h2>
                <p className="text-gray-600 mb-8">{t('contact.subtitle')}</p>

                <div className="flex items-center mb-4">
                  <Mail className="h-5 w-5 mr-2 text-gray-500" aria-hidden="true" />
                  <a href="mailto:info@descubresuiza.com" className="text-gray-700 hover:text-red-600 transition-colors">
                    info@descubresuiza.com
                  </a>
                </div>

                <div className="flex items-center mb-4">
                  <Phone className="h-5 w-5 mr-2 text-gray-500" aria-hidden="true" />
                  <a href="tel:+41766242662" className="text-gray-700 hover:text-red-600 transition-colors">
                    +41 76 624 26 62
                  </a>
                </div>

                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mt-6" role="alert">
                  <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2" aria-hidden="true" />
                    <p className="text-sm">{t('contact.responseMessage')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 px-4">
              <div className="max-w-md">
                <h3 className="text-2xl font-bold mb-4">{t('contact.form.title')}</h3>
                {success && isMounted ? (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-4" role="alert">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2" aria-hidden="true" />
                      <p className="text-sm">{t('contact.form.success')}</p>
                    </div>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-gray-700">{t('contact.form.name')}</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" aria-hidden="true" />
                        <Input
                          id="name"
                          type="text"
                          placeholder={t('contact.form.namePlaceholder')}
                          {...form.register("name")}
                          className="pl-10"
                        />
                      </div>
                      {form.formState.errors.name && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-gray-700">{t('contact.form.email')}</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" aria-hidden="true" />
                        <Input
                          id="email"
                          type="email"
                          placeholder={t('contact.form.emailPlaceholder')}
                          {...form.register("email")}
                          className="pl-10"
                        />
                      </div>
                      {form.formState.errors.email && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-gray-700">{t('contact.form.phone')}</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" aria-hidden="true" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder={t('contact.form.phonePlaceholder')}
                          {...form.register("phone")}
                          className="pl-10"
                        />
                      </div>
                      {form.formState.errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-gray-700">{t('contact.form.message')}</Label>
                      <Textarea
                        id="message"
                        placeholder={t('contact.form.messagePlaceholder')}
                        rows={5}
                        {...form.register("message")}
                        className="resize-none"
                      />
                      {form.formState.errors.message && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.message.message}</p>
                      )}
                    </div>

                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white">
                      {t('contact.form.send')}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </PageLayout>
  );
};

export default Contacto;
