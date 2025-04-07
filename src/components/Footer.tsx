
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  CreditCard, 
  Shield, 
  Award,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación sencilla de email
    if (!email || !email.includes('@') || email.trim() === '') {
      toast({
        title: "Error",
        description: "Por favor ingresa un email válido",
        variant: "destructive"
      });
      return;
    }
    
    // En una implementación real, aquí enviaríamos el email a un API
    toast({
      title: "¡Suscripción exitosa!",
      description: "Te has suscrito a nuestro boletín informativo",
    });
    
    setEmail("");
  };
  
  return (
    <footer className="bg-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-gray-200">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-red-600">Descubre Suiza</h3>
            <p className="text-sm text-gray-600 mb-6">
              Tours personalizados para descubrir la belleza y cultura de Suiza con guías expertos en español. Desde 2008 creando experiencias únicas en el corazón de Europa.
            </p>
            <div className="space-y-3">
              <a href="tel:+41783091813" className="flex items-center text-sm text-gray-600 hover:text-red-600 transition-colors">
                <Phone className="w-4 h-4 text-red-600 mr-3" />
                <span>+41 783091813</span>
              </a>
              <a href="mailto:info@descubresuiza.com" className="flex items-center text-sm text-gray-600 hover:text-red-600 transition-colors">
                <Mail className="w-4 h-4 text-red-600 mr-3" />
                <span>info@descubresuiza.com</span>
              </a>
              <div className="flex items-start text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-red-600 mr-3 mt-1" />
                <span>Bahnhofstrasse 25, 8001 Zürich, Suiza</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 text-red-600 mr-3" />
                <span>Lun-Vie: 9:00-18:00 | Sáb: 10:00-14:00</span>
              </div>
            </div>
            
            {/* Newsletter Subscription */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold uppercase text-gray-500 mb-3">Boletín informativo</h4>
              <form onSubmit={handleSubscribe} className="flex">
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  className="rounded-r-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Tu dirección de email"
                />
                <Button type="submit" className="rounded-l-none bg-red-600 hover:bg-red-700">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
              <p className="text-xs text-gray-500 mt-2">
                Recibe las últimas novedades y promociones exclusivas
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Destinos</h4>
            <ul className="space-y-2">
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Alpes Suizos</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Región de Jungfrau</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Lago de Ginebra</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Cantón del Tesino</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Engadina</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Región de Zermatt</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Ciudades principales</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Tours & Experiencias</h4>
            <ul className="space-y-2">
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Suiza Esencial</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Suiza Panorámica</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Gran Tour Suizo</Link></li>
              <li><Link to="/tours" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Trenes panorámicos</Link></li>
              <li><Link to="/servicios" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Aventura en los Alpes</Link></li>
              <li><Link to="/servicios" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Rutas gastronómicas</Link></li>
              <li><Link to="/contacto" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Tours personalizados</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/sobre-nosotros" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Sobre nosotros</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-600 hover:text-red-600 transition-colors">FAQ</Link></li>
              <li><Link to="/blog" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Blog de viajes</Link></li>
              <li><Link to="/#testimonios" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Testimonios</Link></li>
              <li><Link to="/contacto" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Contacto</Link></li>
              <li><Link to="/terminos-condiciones" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Términos y condiciones</Link></li>
              <li><Link to="/politica-privacidad" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Política de privacidad</Link></li>
              <li><Link to="/politica-cookies" className="text-sm text-gray-600 hover:text-red-600 transition-colors">Política de cookies</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-gray-200">
          <div className="flex items-center justify-center md:justify-start">
            <CreditCard className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">Pago seguro</h5>
              <p className="text-xs text-gray-500">Visa, Mastercard, PayPal</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <Shield className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">Viaje protegido</h5>
              <p className="text-xs text-gray-500">Seguro incluido en todos los tours</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center md:justify-end">
            <Award className="w-8 h-8 text-gray-400 mr-4" />
            <div>
              <h5 className="font-medium text-gray-700">Reconocimientos</h5>
              <p className="text-xs text-gray-500">Swiss Tourism Gold Partner</p>
            </div>
          </div>
        </div>
        
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {currentYear} Descubre Suiza. Todos los derechos reservados. IATA: 12345678
          </p>
          <div className="flex space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-colors" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
              <span className="sr-only">Facebook</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-colors" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
              <span className="sr-only">Twitter</span>
            </a>
            <a href="https://www.instagram.com/descubre_suiza/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-colors" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-colors" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
              <span className="sr-only">YouTube</span>
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Las imágenes utilizadas son propiedad de Suiza Turismo y socios oficiales. Precios sujetos a disponibilidad.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
