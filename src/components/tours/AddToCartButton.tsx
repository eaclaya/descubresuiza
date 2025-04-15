
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from 'react-router-dom';
import { useLanguage } from "@/context/LanguageContext";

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
  const { t, getLocalizedPath } = useLanguage();
  
  const handleAddToCart = () => {
    setLoading(true);
    
    try {
      // Obtener el carrito actual o crear uno nuevo
      const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
      
      // Determinar la imagen principal siguiendo la misma lógica que en TourCard
      const getMainImage = () => {
        if (tourImages && Array.isArray(tourImages) && tourImages.length >= 3) {
          return tourImages[2]; // Preferentemente la tercera imagen
        } else if (tourImages && Array.isArray(tourImages) && tourImages.length >= 2) {
          return tourImages[1]; // O la segunda imagen si no hay tercera
        } else if (tourImages && Array.isArray(tourImages) && tourImages.length > 0) {
          return tourImages[0]; // O la primera imagen si no hay segunda
        } else if (tourImage) {
          return tourImage; // O la imagen individual si no hay array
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
        title: t('cart.addedToCart') || "¡Agregado al carrito!",
        description: `${plan.name} ${t('cart.hasBeenAddedToCart') || "ha sido agregado a tu carrito"}`,
        duration: 3000,
      });
      
      // Navegar al carrito con un pequeño retraso para que la notificación sea visible
      setTimeout(() => {
        // Asegurar que la página se desplaza al inicio al navegar
        window.scrollTo(0, 0); 
        navigate(getLocalizedPath('/carrito'));
      }, 800);
    } catch (error) {
      console.error("Error al agregar al carrito:", error);
      toast({
        title: t('errors.error') || "Error",
        description: t('cart.errorAddingToCart') || "No se pudo agregar al carrito. Intenta nuevamente.",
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
            <span className="animate-spin mr-2">●</span> {t('cart.adding') || "Agregando..."}
          </>
        ) : (
          <>
            <ShoppingCart className="mr-2 h-4 w-4" /> {t('tours.book')}
          </>
        )}
      </Button>
      
      <Button 
        variant="outline" 
        asChild
        className="border-red-600 text-red-600 hover:bg-red-50"
      >
        <Link to="#itinerario">{t('tourDetails.itinerary')}</Link>
      </Button>
    </div>
  );
};

export default AddToCartButton;
