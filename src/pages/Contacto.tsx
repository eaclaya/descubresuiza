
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
        mensaje: planName ? `Estoy interesado en el plan "${planName}" para el tour ${tourTitle}.` : prev.mensaje
      }));
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null); // Limpiar errores previos
    
    try {
      const tourId = searchParams.get("tourId") || null;
      const planName = searchParams.get("planName") || null;
      
      // Validar el formulario
      if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
        toast({
          title: "Error",
          description: "Por favor completa todos los campos obligatorios",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }
      
      // Enviar datos a la función de borde de Supabase
      const response = await fetch(
        "https://dgssbglaskcvwwatnwtd.functions.supabase.co/submit-contact-form",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre: formData.nombre,
            email: formData.email,
            telefono: formData.telefono || null,
            fecha_viaje: formData.fecha_viaje || null,
            tour_interes: formData.tour_interes || null,
            mensaje: formData.mensaje,
            num_personas: parseInt(formData.num_personas) || 1,
            tour_id: tourId,
            tour_plan: planName,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Error al enviar el formulario");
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
        title: "Mensaje enviado",
        description: "Nos pondremos en contacto contigo lo antes posible",
        variant: "default"
      });

      // Redirigir después de 3 segundos
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } catch (error) {
      console.error("Error enviando formulario:", error);
      setFormError(error instanceof Error ? error.message : "Ocurrió un error al enviar el formulario");
      setSubmission({
        status: 'error'
      });
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "No se pudo enviar el formulario. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Contacto | Descubre Suiza</title>
        <meta name="description" content="Contáctanos para planificar tu viaje a Suiza o resolver cualquier duda sobre nuestros tours y servicios. Estamos aquí para ayudarte." />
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
              <h1 className="text-4xl font-bold text-red-600 mb-4">Contacta con nosotros</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Estamos aquí para resolver todas tus dudas sobre nuestros tours por Suiza. Nuestro equipo de expertos te ayudará a planificar el viaje perfecto.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Envíanos un mensaje</h2>
                  
                  {formSubmitted ? (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg mb-4 flex flex-col items-center">
                      <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <Check className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="font-medium text-lg mb-2">¡Mensaje enviado con éxito!</p>
                      <p className="text-sm text-center mb-4">Nos pondremos en contacto contigo lo antes posible.</p>
                      
                      {submission.id && (
                        <div className="w-full mt-2 p-3 bg-green-100 rounded-md">
                          <p className="text-xs text-center">
                            ID de seguimiento: <span className="font-mono font-medium">{submission.id}</span>
                          </p>
                        </div>
                      )}
                      
                      <div className="mt-4">
                        <p className="text-xs text-center">Redirigiendo a la página principal en 3 segundos...</p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      {formError && (
                        <Alert variant="destructive" className="mb-4">
                          <AlertDescription>{formError}</AlertDescription>
                        </Alert>
                      )}
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Nombre completo<span className="text-red-600">*</span></label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="text" 
                              id="nombre" 
                              required 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder="Tu nombre"
                              value={formData.nombre}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email<span className="text-red-600">*</span></label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="email" 
                              id="email" 
                              required 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder="tu@email.com"
                              value={formData.email}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">Teléfono (opcional)</label>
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
                          <label htmlFor="fecha_viaje" className="block text-sm font-medium text-gray-700 mb-1">Fecha aproximada de viaje</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Calendar className="h-5 w-5 text-gray-400" />
                            </div>
                            <input 
                              type="text" 
                              id="fecha_viaje" 
                              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                              placeholder="Mes / Año"
                              value={formData.fecha_viaje}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label htmlFor="tour_interes" className="block text-sm font-medium text-gray-700 mb-1">Tour de interés</label>
                        <select 
                          id="tour_interes" 
                          className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                          value={formData.tour_interes}
                          onChange={handleInputChange}
                        >
                          <option value="">Selecciona un tour</option>
                          <option value="tour-zurich">Tour de Zúrich</option>
                          <option value="tour-alpes">Tour de los Alpes Suizos</option>
                          <option value="tour-appenzell">Tour de Appenzell</option>
                          <option value="tour-combinado">Tours Combinados</option>
                          <option value="tour-personalizado">Tour Personalizado</option>
                          <option value="traslados">Servicio de Traslados</option>
                          <option value="guias">Guías Turísticos</option>
                          <option value="fotografias">Sesiones Fotográficas</option>
                        </select>
                      </div>
                      
                      <div className="mb-4">
                        <label htmlFor="num_personas" className="block text-sm font-medium text-gray-700 mb-1">Número de personas</label>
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
                        <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1">Mensaje<span className="text-red-600">*</span></label>
                        <textarea 
                          id="mensaje" 
                          rows={4} 
                          required 
                          className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                          placeholder="¿En qué podemos ayudarte?"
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
                            Acepto la <a href="/politica-privacidad" className="text-red-600 hover:underline">política de privacidad</a> y el tratamiento de mis datos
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
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Enviar mensaje
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
              
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Información de contacto</h2>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Teléfono</h3>
                        <p className="text-gray-600">Lunes a Viernes: 9:00 - 18:00</p>
                        <a href="tel:+41783091813" className="text-red-600 hover:underline font-medium">+41 783091813</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Email</h3>
                        <p className="text-gray-600">Respondemos en 24-48h</p>
                        <a href="mailto:info@descubresuiza.com" className="text-red-600 hover:underline font-medium">info@descubresuiza.com</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Oficina central</h3>
                        <p className="text-gray-600">Wilenstrasse 36</p>
                        <p className="text-gray-600">9532 Rickenbach (Thurgau), Suiza</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Horario de atención</h3>
                        <p className="text-gray-600">Lunes a Viernes: 9:00 - 18:00</p>
                        <p className="text-gray-600">Sábados: 10:00 - 14:00 (CET)</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.0969400412136!2d8.536984712502773!3d47.37276127125445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a08cc0e6e51%3A0xf5c698b65f8c52a7!2sBahnhofstrasse%2C%208001%20Z%C3%BCrich%2C%20Switzerland!5e0!3m2!1sen!2suk!4v1680179339918!5m2!1sen!2suk" width="100%" height="300" style={{
                  border: 0
                }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ubicación de nuestra oficina central"></iframe>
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
