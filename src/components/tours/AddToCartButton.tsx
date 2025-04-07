
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { TourPlan } from './TourPricing';

interface AddToCartButtonProps {
  tourId: string;
  tourTitle: string;
  plan: TourPlan;
}

const AddToCartButton = ({ tourId, tourTitle, plan }: AddToCartButtonProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const handleAddToCart = () => {
    setLoading(true);
    
    try {
      // Obtener el carrito actual o crear uno nuevo
      const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
      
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
      
      // Opcionalmente, navegar al carrito después de un breve retraso
      setTimeout(() => {
        navigate('/carrito');
      }, 500);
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
    <Button
      onClick={handleAddToCart}
      disabled={loading}
      className="w-full bg-red-600 hover:bg-red-700 text-white transition-colors duration-300"
    >
      {loading ? (
        <>
          <span className="animate-spin mr-2">●</span> Agregando...
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" /> Agregar al carrito
        </>
      )}
    </Button>
  );
};

export default AddToCartButton;
