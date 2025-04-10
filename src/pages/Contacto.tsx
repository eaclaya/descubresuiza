
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Send,
  Facebook,
  Instagram,
  Twitter,
  Linkedin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

const Contacto = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    reason: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      reason: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    toast({
      title: "Formulario enviado",
      description: "Hemos recibido tu mensaje. Te contactaremos a la brevedad.",
    });
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      reason: ""
    });
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <Helmet>
        <title>Contacto | Descubre Suiza</title>
        <meta name="description" content="Ponte en contacto con nuestro equipo de expertos en viajes por Suiza. Estamos aquí para responder tus consultas y ayudarte a planificar tu viaje perfecto." />
      </Helmet>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contacta con Nosotros</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Estamos aquí para ayudarte a planificar tu aventura perfecta en Suiza.
          No dudes en contactarnos para cualquier consulta.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <Card className="border-2 hover:border-red-600 transition-colors">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-red-100 p-4 rounded-full mb-4">
              <MapPin className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Dirección</h3>
            <p className="text-gray-600">
              Bahnhofstrasse 42<br />
              8001 Zúrich, Suiza
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-red-600 transition-colors">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-red-100 p-4 rounded-full mb-4">
              <Phone className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Teléfono</h3>
            <p className="text-gray-600">
              +41 44 123 45 67<br />
              +41 79 987 65 43 (WhatsApp)
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-red-600 transition-colors">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-red-100 p-4 rounded-full mb-4">
              <Mail className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <p className="text-gray-600">
              info@descubresuiza.com<br />
              reservas@descubresuiza.com
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Horario de Atención</h2>
            <div className="space-y-2">
              <div className="flex items-start">
                <Clock className="h-5 w-5 mr-2 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium">Lunes a Viernes</p>
                  <p className="text-gray-600">9:00 - 18:00 (CET)</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="h-5 w-5 mr-2 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium">Sábados</p>
                  <p className="text-gray-600">10:00 - 14:00 (CET)</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="h-5 w-5 mr-2 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium">Domingos y Festivos</p>
                  <p className="text-gray-600">Cerrado (Emergencias 24/7)</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Chatea con Nosotros</h2>
            <p className="text-gray-600 mb-4">
              ¿Prefieres una respuesta inmediata? Chatea con nuestro equipo en tiempo real.
            </p>
            <Button className="w-full md:w-auto">
              <MessageSquare className="mr-2 h-4 w-4" /> Iniciar Chat
            </Button>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Síguenos</h2>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-100 p-2 rounded-full hover:bg-red-100 transition-colors">
                <Facebook className="h-5 w-5 text-gray-700" />
              </a>
              <a href="#" className="bg-gray-100 p-2 rounded-full hover:bg-red-100 transition-colors">
                <Instagram className="h-5 w-5 text-gray-700" />
              </a>
              <a href="#" className="bg-gray-100 p-2 rounded-full hover:bg-red-100 transition-colors">
                <Twitter className="h-5 w-5 text-gray-700" />
              </a>
              <a href="#" className="bg-gray-100 p-2 rounded-full hover:bg-red-100 transition-colors">
                <Linkedin className="h-5 w-5 text-gray-700" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <Card className="border-2">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Envíanos un Mensaje</h2>
              <p className="text-gray-600 mb-6">
                Completa el siguiente formulario y nos pondremos en contacto contigo lo antes posible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input 
                      id="name" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Tu nombre" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo electrónico</Label>
                    <Input 
                      id="email" 
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com" 
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Motivo de contacto</Label>
                  <Select value={formData.reason} onValueChange={handleSelectChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un motivo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="info-general">Información general</SelectItem>
                      <SelectItem value="reserva">Reserva de tours</SelectItem>
                      <SelectItem value="presupuesto">Solicitud de presupuesto</SelectItem>
                      <SelectItem value="personalizado">Tour personalizado</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Asunto</Label>
                  <Input 
                    id="subject" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Asunto de tu mensaje" 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea 
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Escribe tu mensaje aquí..." 
                    rows={5}
                    required 
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  <Send className="mr-2 h-4 w-4" /> Enviar Mensaje
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden h-96 mb-8">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10800.767740521718!2d8.5351079479501!3d47.37176721869253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a0ccb3deb77%3A0x41d5468e6054590!2sBahnhofstrasse%2C%20Z%C3%BArich%2C%20Suiza!5e0!3m2!1ses!2ses!4v1659661986208!5m2!1ses!2ses" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación de nuestra oficina"
        ></iframe>
      </div>
    </div>
  );
};

export default Contacto;
