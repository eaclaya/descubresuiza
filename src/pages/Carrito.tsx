
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trash2, ShoppingBag, AlertCircle, Calendar, Users } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { format } from "date-fns";
import { es } from "date-fns/locale";

// Definir el tipo para los elementos del carrito
interface CartItem {
  id: string;
  tourId: string;
  tourTitle: string;
  tourImage?: string;
  planId: string;
  planName: string;
  price: number;
  date?: string;
  people?: number;
  quantity: number;
  addedAt: string;
}

export default function Carrito() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Cargar items del carrito desde localStorage
  useEffect(() => {
    const loadCart = () => {
      try {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
          const parsedCart = JSON.parse(storedCart);
          setCartItems(parsedCart);
        }
      } catch (error) {
        console.error("Error al cargar el carrito:", error);
        toast({
          title: "Error",
          description: "No se pudo cargar el carrito",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    
    loadCart();
  }, [toast]);

  // Calcular subtotal
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Impuestos (8% IVA en Suiza)
  const taxRate = 0.08;
  const taxAmount = subtotal * taxRate;
  
  // Total con descuento si aplica
  const total = subtotal + taxAmount - discountAmount;

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (id: string) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    
    toast({
      title: "Elemento eliminado",
      description: "El tour ha sido eliminado de tu carrito",
    });

    // Disparar evento para actualizar contadores de carrito en otros componentes
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const applyCoupon = () => {
    // En una aplicación real, verificaríamos el código con una API
    if (couponCode.toLowerCase() === "swiss10") {
      const discount = subtotal * 0.1; // 10% de descuento
      setDiscountAmount(discount);
      setCouponApplied(true);
      toast({
        title: "Cupón aplicado",
        description: "Se ha aplicado un 10% de descuento a tu compra",
      });
    } else {
      setDiscountAmount(0);
      setCouponApplied(false);
      toast({
        title: "Cupón inválido",
        description: "El código ingresado no es válido o ha expirado",
        variant: "destructive",
      });
    }
  };

  const handleCheckout = () => {
    // En una aplicación real, aquí redireccionaríamos al proceso de pago
    toast({
      title: "Procesando pago",
      description: "Redirigiendo al procesador de pago...",
    });
    
    // Simular redirección al procesador de pago
    setTimeout(() => {
      navigate("/checkout");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Mi Carrito de Compras | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Revisa y confirma tus tours seleccionados en Descubre Suiza. Tours personalizados, privados y experiencias exclusivas en Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">
            Mi Carrito de Compras
          </h1>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
          ) : cartItems.length === 0 ? (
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
                          <TableHead className="w-[250px]">Tour</TableHead>
                          <TableHead>Detalles</TableHead>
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
                                  src={item.tourImage || "/placeholder.svg"} 
                                  alt={item.tourTitle} 
                                  className="w-16 h-16 object-cover rounded"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = "/placeholder.svg";
                                  }} 
                                />
                                <div>
                                  <p className="font-medium">{item.tourTitle}</p>
                                  <p className="text-sm text-gray-500">{item.planName}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              {item.date && (
                                <div className="flex items-center text-sm text-gray-600 mb-1">
                                  <Calendar className="h-3.5 w-3.5 mr-1" />
                                  <span>
                                    {format(new Date(item.date), "d MMM yyyy", { locale: es })}
                                  </span>
                                </div>
                              )}
                              {item.people && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <Users className="h-3.5 w-3.5 mr-1" />
                                  <span>{item.people} {item.people === 1 ? 'persona' : 'personas'}</span>
                                </div>
                              )}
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
      </main>
      
      <Footer />
    </div>
  );
}
