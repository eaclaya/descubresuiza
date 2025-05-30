import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Send, User, Calendar, Loader2 } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useTranslation, Trans } from "react-i18next";
import { SecureForm } from "@/components/security/SecureForm";
import { validateEmail, validateName, validateMessage, validatePhoneNumber, sanitizeInput } from "@/utils/inputValidation";
import { useSecurityLogger } from "@/hooks/useSecurityLogger";

interface FormState {
  nombre: string;
  email: string;
  telefono: string;
  fecha_viaje: string;
  tour_interes: string;
  mensaje: string;
  num_personas: string;
}

const Contacto = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormState>({
    nombre: "",
    email: "",
    telefono: "",
    fecha_viaje: "",
    tour_interes: "",
    mensaje: "",
    num_personas: "1",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<{ id?: string; status: string }>({
    status: 'idle'
  });
  const { toast } = useToast();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  
  // Obtener parámetros de URL si se viene desde un tour
  const [searchParams] = useSearchParams();
  
  useEffect(() => {
    // Pre-rellenar el formulario si hay parámetros en la URL
    const tourId = searchParams.get("tourId");
    const tourTitle = searchParams.get("tourTitle");
    const date = searchParams.get("date");
    const planType = searchParams.get("planType");
    const planName = searchParams.get("planName");
    const numPeople = searchParams.get("numPeople");
    
    if (tourTitle) {
      setFormData(prev => ({
        ...prev,
        tour_interes: tourTitle,
        fecha_viaje: date || "",
        num_personas: numPeople || "1",
        mensaje: planName ? t('booking.interestedInPlan', { planName, tourTitle }) : prev.mensaje
      }));
    }
  }, [searchParams, t]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  const validateForm = (data: FormState): string | null => {
    if (!validateName(data.nombre)) {
      return 'El nombre debe contener solo letras y tener entre 1 y 50 caracteres';
    }
    
    if (!validateEmail(data.email)) {
      return 'Por favor, introduce un email válido';
    }
    
    if (data.telefono && !validatePhoneNumber(data.telefono)) {
      return 'El número de teléfono no es válido';
    }
    
    if (!validateMessage(data.mensaje)) {
      return 'El mensaje debe tener entre 10 y 2000 caracteres';
    }
    
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);
    
    try {
      // Validate form data
      const validationError = validateForm(formData);
      if (validationError) {
        setFormError(validationError);
        await logSecurityEvent('FORM_VALIDATION_FAILED', { error: validationError }, 'warning');
        setIsSubmitting(false);
        return;
      }
      
      const tourId = searchParams.get("tourId") || null;
      const planName = searchParams.get("planName") || null;
      
      // Sanitize form data
      const sanitizedData = {
        nombre: sanitizeInput(formData.nombre),
        email: sanitizeInput(formData.email),
        telefono: formData.telefono ? sanitizeInput(formData.telefono) : null,
        fecha_viaje: formData.fecha_viaje ? sanitizeInput(formData.fecha_viaje) : null,
        tour_interes: formData.tour_interes ? sanitizeInput(formData.tour_interes) : null,
        mensaje: sanitizeInput(formData.mensaje),
        num_personas: parseInt(formData.num_personas) || 1,
        tour_id: tourId,
        tour_plan: planName,
      };
      
      // Log submission attempt
      await logSecurityEvent('CONTACT_FORM_SUBMISSION_ATTEMPT', {
        email: sanitizedData.email,
        tour_id: tourId
      });
      
      // Send data to edge function
      const response = await fetch(
        "https://dgssbglaskcvwwatnwtd.functions.supabase.co/submit-contact-form",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(sanitizedData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || t('contact.form.submitError'));
      }

      // Enviar email de confirmación al cliente (detectando idioma actual)
      try {
        await fetch("https://dgssbglaskcvwwatnwtd.functions.supabase.co/send-contact-confirmation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            nombre: formData.nombre,
            idioma: i18n.language || "es",
            tour_interes: formData.tour_interes,
            mensaje: formData.mensaje
          })
        });
      } catch (emailErr) {
        // No bloqueante
        console.warn("No se pudo enviar email de confirmación al cliente:", emailErr);
      }

      // Enviar email al admin notificando el nuevo contacto
      try {
        await fetch("https://dgssbglaskcvwwatnwtd.functions.supabase.co/send-admin-notification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "contact",
            data: {
              nombre: formData.nombre,
              email: formData.email,
              telefono: formData.telefono,
              fecha_viaje: formData.fecha_viaje,
              tour_interes: formData.tour_interes,
              mensaje: formData.mensaje,
              num_personas: formData.num_personas,
              tour_id: tourId,
              tour_plan: planName
            }
          })
        });
      } catch (mailErr) {
        // No bloquea al usuario si el email falla, solo loguea
        console.warn("No se pudo enviar email admin:", mailErr);
      }
      
      // Intentar obtener el ID del formulario creado para seguimiento
      const { data } = await supabase
        .from('contact_forms')
        .select('id')
        .eq('email', formData.email)
        .order('created_at', { ascending: false })
        .limit(1);
        
      if (data && data.length > 0) {
        setSubmission({
          id: data[0].id,
          status: 'success'
        });
      }

      setFormSubmitted(true);
      toast({
        title: t('contact.form.messageSent'),
        description: t('contact.form.willContactSoon'),
        variant: "default"
      });

      // Redirigir después de 3 segundos
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } catch (error) {
      console.error("Error enviando formulario:", error);
      setFormError(error instanceof Error ? error.message : t('contact.form.errorOccurred'));
      setSubmission({
        status: 'error'
      });
      toast({
        title: t('common.error'),
        description: error instanceof Error ? error.message : t('contact.form.couldNotSend'),
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const { logSecurityEvent } = useSecurityLogger();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('contact.title')} | Discover Switzerland</title>
        <meta name="description" content={t('contact.metaDescription')} />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white py-[80px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-red-600 mb-4">{t('contact.title')}</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('contact.subtitle')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">{t('contact.form.sendMessage')}</h2>
                  
                  {formSubmitted ? (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg mb-4 flex flex-col items-center">
                      <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <Check className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="font-medium text-lg mb-2">{t('contact.form.success')}</p>
                      <p className="text-sm text-center mb-4">{t('contact.form.willContactSoon')}</p>
                      
                      {submission.id && (
                        <div className="w-full mt-2 p-3 bg-green-100 rounded-md">
                          <p className="text-xs text-center">
                            {t('contact.form.trackingId')}: <span className="font-mono font-medium">{submission.id}</span>
                          </p>
                        </div>
                      )}
                      
                      <div className="mt-4">
                        <p className="text-xs text-center">{t('contact.form.redirectingToHome')}</p>
                      </div>
                    </div>
                  ) : (
                    <SecureForm onSubmit={handleSubmit} formType="contact">
                      {formError && (
                        <Alert variant="destructive" className="mb-4">
                          <AlertDescription>{formError}</AlertDescription>
                        </Alert>
                      )}
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.name')}<span className="text-red-600">*</span></label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="text" 
                              id="nombre" 
                              required 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder={t('contact.form.namePlaceholder')}
                              value={formData.nombre}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.email')}<span className="text-red-600">*</span></label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="email" 
                              id="email" 
                              required 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder={t('contact.form.emailPlaceholder')}
                              value={formData.email}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.phone')}</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Phone className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="tel" 
                              id="telefono" 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder="+41 783091813"
                              value={formData.telefono}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="fecha_viaje" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.travelDate')}</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Calendar className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="text" 
                              id="fecha_viaje" 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder={t('contact.form.monthYear')}
                              value={formData.fecha_viaje}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label htmlFor="tour_interes" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.tourInterest')}</label>
                        <select 
                          id="tour_interes" 
                          className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                          value={formData.tour_interes}
                          onChange={handleInputChange}
                        >
                          <option value="">{t('contact.form.selectTour')}</option>
                          <option value="tour-zurich">{t('tours.zurich')}</option>
                          <option value="tour-alpes">{t('tours.alps')}</option>
                          <option value="tour-appenzell">{t('tours.appenzell')}</option>
                          <option value="tour-combinado">{t('tours.combined')}</option>
                          <option value="tour-personalizado">{t('navigation.customTour')}</option>
                          <option value="traslados">{t('servicesMenu.transfers')}</option>
                          <option value="guias">{t('servicesMenu.guides')}</option>
                          <option value="fotografias">{t('servicesMenu.photoSessions')}</option>
                        </select>
                      </div>
                      
                      <div className="mb-4">
                        <label htmlFor="num_personas" className="block text-sm font-medium text-gray-700 mb-1">{t('booking.peopleCount')}</label>
                        <input 
                          type="number" 
                          id="num_personas" 
                          min="1" 
                          className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                          value={formData.num_personas}
                          onChange={handleInputChange}
                        />
                      </div>
                      
                      <div className="mb-6">
                        <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.message')}<span className="text-red-600">*</span></label>
                        <textarea 
                          id="mensaje" 
                          rows={4} 
                          required 
                          className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                          placeholder={t('contact.form.messagePlaceholder')}
                          value={formData.mensaje}
                          onChange={handleInputChange}
                        ></textarea>
                      </div>
                      
                      <div className="flex items-start mb-6">
                        <div className="flex items-center h-5">
                          <input id="terminos" type="checkbox" required className="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300 rounded" />
                        </div>
                        <div className="ml-3 text-sm">
                          <label htmlFor="terminos" className="text-gray-600">
                            <Trans
                              i18nKey="contact.form.acceptPrivacyPolicy"
                              components={{
                                privacyLink: <a href="/politica-privacidad" className="text-red-600 hover:underline" target="_blank" rel="noopener" />,
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 flex items-center justify-center"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            {t('contact.form.sending')}
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            {t('contact.form.submit')}
                          </>
                        )}
                      </Button>
                    </SecureForm>
                  )}
                </div>
              </div>
              
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">{t('contact.contactInfo.title')}</h2>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{t('contact.contactInfo.phone')}</h3>
                        <p className="text-gray-600">{t('contact.contactInfo.weekdayHours')}</p>
                        <a href="tel:+41783091813" className="text-red-600 hover:underline font-medium">+41 783091813</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{t('contact.contactInfo.email')}</h3>
                        <p className="text-gray-600">{t('contact.contactInfo.responseTime')}</p>
                        <a href="mailto:info@descubresuiza.com" className="text-red-600 hover:underline font-medium">info@descubresuiza.com</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{t('contact.contactInfo.headquarters')}</h3>
                        <p className="text-gray-600">Wilenstrasse 36</p>
                        <p className="text-gray-600">9532 Rickenbach (Thurgau), {t('contact.contactInfo.switzerland')}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{t('contact.contactInfo.hours')}</h3>
                        <p className="text-gray-600">{t('contact.contactInfo.mondayToFriday')}</p>
                        <p className="text-gray-600">{t('contact.contactInfo.saturday')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const Check = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 6L9 17l-5-5"/>
  </svg>
);

export default Contacto;
