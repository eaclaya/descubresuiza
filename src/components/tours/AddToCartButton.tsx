
import React from "react";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { TourPlan } from "./types";

interface AddToCartButtonProps {
  tourId: string;
  tourTitle: string;
  plan: TourPlan;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ tourId, tourTitle, plan }) => {
  const { toast } = useToast();

  const addToCart = () => {
    // Recuperar el carrito actual del localStorage
    let currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Crear el nuevo ítem
    const newItem = {
      id: `${tourId}-${plan.id}-${Date.now()}`, // ID único para el ítem del carrito
      tourId,
      tourTitle,
      planId: plan.id,
      planName: plan.name,
      price: plan.discountPrice,
      regularPrice: plan.regularPrice,
      type: plan.type,
      maxPeople: plan.maxPeople,
      quantity: 1,
      addedAt: new Date().toISOString()
    };
    
    // Añadir al carrito
    currentCart.push(newItem);
    
    // Guardar en localStorage
    localStorage.setItem('cart', JSON.stringify(currentCart));
    
    // Notificar al usuario
    toast({
      title: "¡Añadido al carrito!",
      description: `${plan.name} ha sido añadido a tu carrito.`,
      duration: 3000,
    });
    
    // Disparar evento para actualizar contador del carrito
    const event = new Event('cartUpdated');
    window.dispatchEvent(event);
  };
  
  return (
    <Button 
      onClick={addToCart}
      className="w-full"
      variant={plan.isPromoted ? "default" : "outline"}
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      Añadir al carrito
    </Button>
  );
};

export default AddToCartButton;
