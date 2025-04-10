
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from 'react-router-dom';

// Define TourPlan type locally since it's not exported from TourPricing
interface TourPlan {
  id: string;
  name: string;
  discountPrice: number;
}

interface AddToCartButtonProps {
  tourId: string;
  tourTitle: string;
  plan: TourPlan;
  tourImage?: string;
  tourImages?: string[];
}

const AddToCartButton = ({ tourId, tourTitle, plan, tourImage, tourImages }: AddToCartButtonProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const handleAddToCart = () => {
    setLoading(true);
    
    try {
      // Obtener el carrito actual o crear uno nuevo
      const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
      
      // Determinar la imagen principal siguiendo una lógica consistente
      const getMainImage = () => {
        // Prioridad a la tercera imagen del array si existe
        if (tourImages && Array.isArray(tourImages) && tourImages.length > 2) {
          return tourImages[2]; // Usamos la tercera imagen como principal
        } else if (tourImages && Array.isArray(tourImages) && tourImages.length > 1) {
          return tourImages[1]; // Si no hay tercera imagen, usamos la segunda
        } else if (tourImages && Array.isArray(tourImages) && tourImages.length > 0) {
          return tourImages[0]; // Si no hay segunda imagen, usamos la primera
        } else if (tourImage) {
          return tourImage;
        }
        return '/placeholder.svg'; // Imagen por defecto
      };
      
      const mainImage = getMainImage();
      
      // Crear el item para el carrito
      const cartItem = {
        id: `${tourId}-${plan.id}-${Date.now()}`,
        tourId,
        tourTitle,
        planId: plan.id,
        planName: plan.name,
        price: plan.discountPrice,
        quantity: 1,
        addedAt: new Date().toISOString(),
        tourImage: mainImage,
        tourImages: tourImages
      };
      
      // Agregar al carrito
      const newCart = [...currentCart, cartItem];
      localStorage.setItem('cart', JSON.stringify(newCart));
      
      // Mostrar notificación de éxito
      toast({
        title: "¡Agregado al carrito!",
        description: `${plan.name} ha sido agregado a tu carrito`,
        duration: 3000,
      });
      
      // Navegar al carrito con un pequeño retraso para que la notificación sea visible
      setTimeout(() => {
        // Asegurar que la página se desplaza al inicio al navegar
        window.scrollTo(0, 0); 
        navigate('/carrito');
      }, 800);
    } catch (error) {
      console.error("Error al agregar al carrito:", error);
      toast({
        title: "Error",
        description: "No se pudo agregar al carrito. Intenta nuevamente.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
      <Button
        onClick={handleAddToCart}
        disabled={loading}
        className="bg-red-600 hover:bg-red-700 text-white transition-colors duration-300"
      >
        {loading ? (
          <>
            <span className="animate-spin mr-2">●</span> Agregando...
          </>
        ) : (
          <>
            <ShoppingCart className="mr-2 h-4 w-4" /> Reservar
          </>
        )}
      </Button>
      
      <Button 
        variant="outline" 
        asChild
        className="border-red-600 text-red-600 hover:bg-red-50"
      >
        <Link to="#itinerario">Ver itinerario</Link>
      </Button>
    </div>
  );
};

export default AddToCartButton;
