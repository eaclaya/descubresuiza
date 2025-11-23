import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/components/AuthContext';
import { apiClient } from '@/lib/api-client';

interface CartItem {
  id: string;
  tourId: string;
  tourTitle: string;
  planId: string;
  planName: string;
  price: number;
  quantity: number;
  addedAt: string;
  tourImage: string;
  date?: string;
  people?: number;
  special_requests?: string;
  participant_details?: Array<Record<string, any>>;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const loadCartItems = () => {
      try {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
          const parsedCart = JSON.parse(storedCart);
          setCartItems(parsedCart);
        }
      } catch (error) {
        console.error('Error al cargar el carrito:', error);
        toast({
          title: 'Error',
          description: 'No se pudieron cargar los productos del carrito',
          variant: 'destructive'
        });
      }
    };
    loadCartItems();

    window.addEventListener('storage', loadCartItems);
    return () => {
      window.removeEventListener('storage', loadCartItems);
    };
  }, [toast]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const total = subtotal - discountAmount;

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      const updatedItems = cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: newQuantity
            }
          : item
      );
      setCartItems(updatedItems);
      localStorage.setItem('cart', JSON.stringify(updatedItems));
    } catch (error) {
      console.error('Error al actualizar cantidad:', error);
      toast({
        title: 'Error',
        description: 'No se pudo actualizar la cantidad',
        variant: 'destructive'
      });
    }
  };

  const removeItem = (id: string) => {
    try {
      const updatedItems = cartItems.filter((item) => item.id !== id);
      setCartItems(updatedItems);
      localStorage.setItem('cart', JSON.stringify(updatedItems));
      toast({
        title: 'Producto eliminado',
        description: 'El tour ha sido eliminado del carrito',
        duration: 3000
      });
    } catch (error) {
      console.error('Error al eliminar item:', error);
      toast({
        title: 'Error',
        description: 'No se pudo eliminar el producto',
        variant: 'destructive'
      });
    }
  };

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === 'swiss10') {
      const discount = subtotal * 0.1;
      setDiscountAmount(discount);
      setCouponApplied(true);
      toast({
        title: 'Cupón aplicado',
        description: 'Se ha aplicado un 10% de descuento',
        duration: 3000
      });
    } else {
      setDiscountAmount(0);
      setCouponApplied(false);
      toast({
        title: 'Código inválido',
        description: 'El código de cupón introducido no es válido',
        variant: 'destructive'
      });
    }
  };

  const handleCheckout = async () => {
    try {
      if (!user) {
        toast({
          title: 'Inicia sesión para continuar',
          description: 'Necesitas una cuenta para completar tu reserva.',
          variant: 'destructive'
        });
        navigate('/login');
        return;
      }

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const defaultDate = tomorrow.toISOString().slice(0, 10);

      const items = cartItems
        .map((item) => {
          const tourId = Number(item.tourId);
          if (Number.isNaN(tourId)) {
            return null;
          }
          return {
            tour_id: tourId,
            tour_date: item.date ? item.date.slice(0, 10) : defaultDate,
            participants: item.people || item.quantity || 1,
            special_requests: item.special_requests || null,
            participant_details: item.participant_details || []
          };
        })
        .filter(Boolean) as Array<Record<string, any>>;

      if (items.length === 0) {
        toast({
          title: 'Cart inválido',
          description: 'No encontramos tours válidos para procesar.',
          variant: 'destructive'
        });
        return;
      }

      const response = await apiClient.createOrder<any>({
        customer_name: user.name || user.email || 'Cliente',
        customer_email: user.email,
        customer_phone: user.profile?.phone || null,
        notes: null,
        items
      });

      const order = (response as any)?.data || response;

      toast({
        title: 'Reserva creada',
        description: 'Te enviaremos el enlace de pago una vez que confirmemos los detalles.'
      });

      if (order?.order_number) {
        navigate(`/orders/${order.order_number}/payment-success`);
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error al procesar el pago:', error);
      toast({
        title: 'Error',
        description: 'No se pudo procesar el pago. Por favor, inténtalo de nuevo.',
        variant: 'destructive'
      });
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return '';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 mt-8">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.5
        }}
        className="py-[30px]"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">Mi Cart de Compras</h1>

        {cartItems.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="flex flex-col items-center">
              <ShoppingBag className="h-16 w-16 text-gray-400 mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Tu carrito está vacío</h2>
              <p className="text-gray-500 mb-6">¿No sabes por dónde empezar? Explora nuestros tours destacados.</p>
              <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => navigate('/tours')}>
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
                                src={item.tourImage}
                                alt={item.tourTitle}
                                className="w-16 h-16 object-cover rounded"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = '/placeholder.svg';
                                }}
                              />
                              <div>
                                <p className="font-medium">{item.tourTitle}</p>
                                <p className="text-sm text-gray-500">{item.planName}</p>
                                {item.date && (
                                  <p className="text-xs text-gray-400 mt-1">
                                    Fecha: {formatDate(item.date)}
                                    {item.people && ` | ${item.people} ${item.people > 1 ? 'personas' : 'persona'}`}
                                  </p>
                                )}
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
                          <TableCell className="font-medium">CHF {(item.price * item.quantity).toFixed(2)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} aria-label="Eliminar producto">
                              <Trash2 className="h-4 w-4 text-gray-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => navigate('/tours')}>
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
                      <Button variant="outline" onClick={applyCoupon} disabled={!couponCode}>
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
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white" onClick={handleCheckout} disabled={cartItems.length === 0}>
                    Completar Compra
                  </Button>
                </CardFooter>
              </Card>

              <div className="mt-4 bg-gray-50 p-4 rounded-md text-sm text-gray-600">
                <h3 className="font-semibold mb-2">Métodos de pago aceptados:</h3>
                <p>Tarjetas de crédito, PayPal, Transferencia bancaria</p>
                <p className="mt-2">
                  Para reservas de grupos grandes o personalizadas, por favor{' '}
                  <Button variant="link" className="p-0 h-auto text-red-600" onClick={() => navigate('/contacto')}>
                    contáctanos directamente
                  </Button>
                  .
                </p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
