
import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FeedbackFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FeedbackForm = ({ open, onOpenChange }: FeedbackFormProps) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      toast({
        title: "Por favor, añade una valoración",
        description: "Selecciona de 1 a 5 estrellas para continuar",
        variant: "destructive"
      });
      return;
    }
    
    if (!name || !email || !feedback) {
      toast({
        title: "Formulario incompleto",
        description: "Por favor, completa todos los campos del formulario",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulación de envío
    setTimeout(() => {
      toast({
        title: "¡Gracias por tu opinión!",
        description: "Hemos recibido tu valoración y la tendremos en cuenta.",
      });
      
      // Reset form
      setRating(0);
      setName("");
      setEmail("");
      setFeedback("");
      setIsSubmitting(false);
      onOpenChange(false);
    }, 1000);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Tu opinión nos importa</DialogTitle>
          <DialogDescription>
            Comparte tu experiencia con Descubre Suiza y ayúdanos a mejorar nuestros servicios.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-2">
            <div className="flex flex-col items-center gap-1.5">
              <Label htmlFor="rating" className="text-center mb-1">¿Cómo valoras tu experiencia?</Label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      className={`h-8 w-8 ${
                        (hoveredRating ? hoveredRating >= star : rating >= star)
                          ? "text-yellow-500 fill-yellow-500" 
                          : "text-gray-300"
                      }`} 
                    />
                  </button>
                ))}
              </div>
              <span className="text-sm text-gray-500 mt-1">
                {rating === 1 && "Muy insatisfecho"}
                {rating === 2 && "Insatisfecho"}
                {rating === 3 && "Neutral"}
                {rating === 4 && "Satisfecho"}
                {rating === 5 && "Muy satisfecho"}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <Label htmlFor="feedback">Tu opinión</Label>
              <Textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Cuéntanos tu experiencia con nuestros servicios..."
                className="min-h-[100px]"
                required
              />
            </div>
          </div>
          
          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="bg-red-600 hover:bg-red-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Enviar opinión"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackForm;
