
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trash2, ShoppingBag, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";

// Actualización para usar la tercera imagen como principal
interface CartItem {
  id: number | string;
  name?: string;
  description?: string;
  price: number;
  quantity: number;
  image?: string;
  tourImage?: string;
  tourImages?: string[];
  tourId?: string;
  tourTitle?: string;
  planId?: string;
  planName?: string;
  addedAt?: string;
}

// Helper function to get the main image from a tour
const getMainImageFromTour = (item: CartItem): string => {
  // Prioridad a la tercera imagen del array si existe
  if (item.tourImages && Array.isArray(item.tourImages) && item.tourImages.length > 2) {
    return item.tourImages[2];
  } else if (item.tourImages && Array.isArray(item.tourImages) && item.tourImages.length > 1) {
    return item.tourImages[1];
  } else if (item.tourImages && Array.isArray(item.tourImages) && item.tourImages.length > 0) {
    return item.tourImages[0];
  } else if (item.tourImage) {
    return item.tourImage;
  } else if (item.image) {
    return item.image;
  }
  return '/placeholder.svg';
};

const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: "Tour por Zúrich",
    description: "Recorrido guiado por los principales puntos de interés de Zúrich",
    price: 149,
    quantity: 1,
    image: "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
  },
  {
    id: 2,
    name: "Excursión Alpes Suizos",
    description: "Visita a los impresionantes paisajes alpinos con transporte incluido",
    price: 249,
    quantity: 1,
    image: "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png",
  }
];

export default function Carrito() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const navigate = useNavigate();

  // Cargar carrito desde localStorage al montar el componente
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Error al cargar el carrito:", error);
    }
  }, []);

  // Calcular subtotal
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Impuestos (8% IVA en Suiza)
  const taxRate = 0.08;
  const taxAmount = subtotal * taxRate;
  
  // Total con descuento si aplica
  const total = subtotal + taxAmount - discountAmount;

  // Helper function to convert id to number if needed
  const getItemId = (id: number | string): number => {
    return typeof id === 'string' ? parseInt(id, 10) : id;
  };

  const updateQuantity = (id: number | string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number | string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyCoupon = () => {
    // En una aplicación real, verificaríamos el código con una API
    if (couponCode.toLowerCase() === "swiss10") {
      const discount = subtotal * 0.1; // 10% de descuento
      setDiscountAmount(discount);
      setCouponApplied(true);
    } else {
      setDiscountAmount(0);
      setCouponApplied(false);
      alert("Código de cupón inválido");
    }
  };

  const handleCheckout = () => {
    // En una aplicación real, aquí redireccionaríamos al proceso de pago
    alert("Redirigiendo al procesador de pago...");
    // navigate("/checkout");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">
          Mi Carrito de Compras
        </h1>
        
        {cartItems.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="flex flex-col items-center">
              <ShoppingBag className="h-16 w-16 text-gray-400 mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Tu carrito está vacío</h2>
              <p className="text-gray-500 mb-6">¿No sabes por dónde empezar? Explora nuestros tours destacados.</p>
              <Button 
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => navigate("/tours")}
              >
                Ver Tours Disponibles
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Artículos ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</CardTitle>
                  <CardDescription>Revisa los servicios en tu carrito</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[250px]">Producto</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cartItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center space-x-3">
                              <img 
                                src={getMainImageFromTour(item)} 
                                alt={item.name || item.tourTitle || "Tour"} 
                                className="w-16 h-16 object-cover rounded"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                                }} 
                              />
                              <div>
                                <p className="font-medium">{item.name || item.tourTitle || `Tour ${item.id}`}</p>
                                <p className="text-sm text-gray-500 hidden sm:block">
                                  {item.description 
                                    ? item.description.substring(0, 50) + '...'
                                    : item.planName 
                                      ? `Plan: ${item.planName}`
                                      : "Tour en Suiza"}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>CHF {item.price.toFixed(2)}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                aria-label="Disminuir cantidad"
                              >
                                -
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button 
                                variant="outline" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Aumentar cantidad"
                              >
                                +
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">
                            CHF {(item.price * item.quantity).toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => removeItem(item.id)}
                              aria-label="Eliminar producto"
                            >
                              <Trash2 className="h-4 w-4 text-gray-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => navigate("/tours")}
                  >
                    Seguir Comprando
                  </Button>
                </CardFooter>
              </Card>
            </div>
            
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Resumen del pedido</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span>CHF {subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Impuestos (8%)</span>
                      <span>CHF {taxAmount.toFixed(2)}</span>
                    </div>
                    
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Descuento</span>
                        <span>-CHF {discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    
                    <Separator />
                    
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>CHF {total.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Código promocional"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        aria-label="Código promocional"
                      />
                      <Button 
                        variant="outline" 
                        onClick={applyCoupon}
                        disabled={!couponCode}
                      >
                        Aplicar
                      </Button>
                    </div>
                    
                    {couponApplied && (
                      <div className="text-green-600 text-sm flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Cupón aplicado correctamente: 10% descuento
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full bg-red-600 hover:bg-red-700 text-white"
                    onClick={handleCheckout}
                  >
                    Completar Compra
                  </Button>
                </CardFooter>
              </Card>
              
              <div className="mt-4 bg-gray-50 p-4 rounded-md text-sm text-gray-600">
                <h3 className="font-semibold mb-2">Métodos de pago aceptados:</h3>
                <p>Tarjetas de crédito, PayPal, Transferencia bancaria</p>
                <p className="mt-2">
                  Para reservas de grupos grandes o personalizadas, por favor
                  <Button variant="link" className="p-0 h-auto text-red-600" onClick={() => navigate('/contacto')}>contáctanos directamente</Button>.
                </p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
