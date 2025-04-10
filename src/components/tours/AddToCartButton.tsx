
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AddToCartButtonProps {
  tourId: string;
  plan: string;
  price: number;
  tourTitle: string;
  className?: string;
  tourImage?: string;
}

const AddToCartButton = ({
  tourId,
  plan,
  price,
  tourTitle,
  className,
  tourImage,
}: AddToCartButtonProps) => {
  const [added, setAdded] = useState(false);
  const { toast } = useToast();

  // Restablecer el estado "added" después de un tiempo
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (added) {
      timer = setTimeout(() => {
        setAdded(false);
      }, 2000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [added]);

  const addToCart = () => {
    // Recuperar el carrito actual del localStorage
    const currentCart = localStorage.getItem('cart');
    let cart = currentCart ? JSON.parse(currentCart) : [];

    // Crear el objeto del tour a añadir
    const tourToAdd = {
      id: `${tourId}-${plan}-${Date.now()}`,
      tourId,
      plan,
      price,
      title: tourTitle,
      dateAdded: new Date().toISOString(),
      image: tourImage || "" // Usar la imagen proporcionada o una cadena vacía
    };

    // Añadir el tour al carrito
    cart.push(tourToAdd);
    
    // Guardar el carrito actualizado en localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Mostrar notificación y actualizar estado
    setAdded(true);
    toast({
      title: "¡Añadido al carrito!",
      description: `Has añadido "${tourTitle}" con el plan "${plan}" a tu carrito.`,
    });
    
    // Opcional: Disparar un evento para que otros componentes puedan actualizarse
    document.dispatchEvent(new Event('cart-updated'));
  };

  return (
    <Button
      onClick={addToCart}
      className={`transition-all ${
        added ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
      } text-white ${className}`}
      disabled={added}
    >
      {added ? (
        <>
          <Check className="mr-2 h-4 w-4" /> Añadido
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" /> Añadir al carrito
        </>
      )}
    </Button>
  );
};

export default AddToCartButton;
