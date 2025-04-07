
import { useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";

interface CartItem {
  id: string;
  tourId: string;
  tourTitle: string;
  planId: string;
  planName: string;
  price: number;
  quantity: number;
  addedAt: string;
}

export const useAbandonedCart = () => {
  useEffect(() => {
    // Function to handle page unload/close
    const handleBeforeUnload = () => {
      try {
        // Get the current cart from local storage
        const cartItems = JSON.parse(localStorage.getItem('cart') || '[]') as CartItem[];
        
        // Only proceed if there are items in the cart and user provided email
        if (cartItems.length > 0) {
          const userEmail = localStorage.getItem('userEmail');
          const userName = localStorage.getItem('userName');
          
          if (userEmail && userName) {
            // Generate a unique cart ID if not exists
            let cartId = localStorage.getItem('cartId');
            if (!cartId) {
              cartId = `cart_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
              localStorage.setItem('cartId', cartId);
            }
            
            // Create payload for the abandoned cart
            const payload = {
              email: userEmail,
              name: userName,
              items: cartItems.map(item => ({
                tourName: `${item.tourTitle} - ${item.planName}`,
                price: item.price * item.quantity
              })),
              cartId
            };
            
            // Store the abandoned cart data in localStorage to send on next visit
            localStorage.setItem('abandonedCart', JSON.stringify(payload));
          }
        }
      } catch (error) {
        console.error('Error saving abandoned cart:', error);
      }
    };

    // Register event listener
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Check if there's a previous abandoned cart to send reminder
    const checkAndSendReminder = async () => {
      try {
        const abandonedCartData = localStorage.getItem('abandonedCart');
        
        if (abandonedCartData) {
          const abandonedCart = JSON.parse(abandonedCartData);
          
          // Add a delay to not send immediately on page load
          setTimeout(async () => {
            try {
              await supabase.functions.invoke('send-cart-reminder', {
                body: abandonedCart
              });
              
              // Remove the abandoned cart data after sending
              localStorage.removeItem('abandonedCart');
            } catch (error) {
              console.error('Error sending cart reminder:', error);
            }
          }, 60000); // Send after 1 minute of page being open
        }
      } catch (error) {
        console.error('Error checking abandoned cart:', error);
      }
    };

    // Run the check on component mount
    checkAndSendReminder();

    // Clean up
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // Function to save user information when they enter it
  const saveUserInfo = (email: string, name: string) => {
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', name);
  };

  return { saveUserInfo };
};
