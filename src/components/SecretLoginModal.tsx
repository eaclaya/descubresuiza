
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { Lock, Shield, AlertTriangle, Ghost } from 'lucide-react';

interface SecretLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'secret' | 'super' | 'emergency' | 'stealth';
}

const loginStyles = {
  secret: {
    bg: 'bg-gray-900',
    border: 'border-gray-600',
    title: 'ACCESO SECRETO',
    icon: Lock,
    buttonColor: 'bg-gray-700 hover:bg-gray-600',
    redirect: '/admin/dashboard'
  },
  super: {
    bg: 'bg-purple-900',
    border: 'border-purple-600',
    title: 'SUPER ADMIN ACCESS',
    icon: Shield,
    buttonColor: 'bg-purple-700 hover:bg-purple-600',
    redirect: '/admin/super-dashboard'
  },
  emergency: {
    bg: 'bg-red-900',
    border: 'border-red-600',
    title: 'EMERGENCY PROTOCOL',
    icon: AlertTriangle,
    buttonColor: 'bg-red-700 hover:bg-red-600',
    redirect: '/admin/emergency-dashboard'
  },
  stealth: {
    bg: 'bg-black',
    border: 'border-gray-800',
    title: 'STEALTH MODE',
    icon: Ghost,
    buttonColor: 'bg-gray-800 hover:bg-gray-700',
    redirect: '/admin/stealth-dashboard'
  }
};

const SecretLoginModal = ({ isOpen, onClose, type }: SecretLoginModalProps) => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const style = loginStyles[type];
  const IconComponent = style.icon;

  const form = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    setIsLoading(true);
    setError('');

    try {
      const { error: signInError } = await signIn(data.email, data.password);
      
      if (signInError) {
        setError('Acceso denegado. Credenciales incorrectas.');
        return;
      }

      // Acceso exitoso - redirigir al dashboard específico
      navigate(style.redirect);
      onClose();
      
    } catch (err) {
      setError('Error de autenticación');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${style.bg} ${style.border} text-white max-w-md`}>
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center space-x-2">
            <IconComponent className="h-6 w-6" />
            <span className="font-mono">{style.title}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-300">Email</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        placeholder="admin@example.com"
                        className="bg-gray-800 border-gray-600 text-white"
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-300">Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="••••••••"
                        className="bg-gray-800 border-gray-600 text-white"
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {error && (
                <div className="text-red-400 text-sm text-center bg-red-900/30 p-2 rounded">
                  {error}
                </div>
              )}

              <div className="flex space-x-2">
                <Button
                  type="submit"
                  className={`flex-1 ${style.buttonColor} text-white`}
                  disabled={isLoading}
                >
                  {isLoading ? 'VERIFICANDO...' : 'ACCEDER'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800"
                  disabled={isLoading}
                >
                  CANCELAR
                </Button>
              </div>
            </form>
          </Form>

          <div className="text-xs text-gray-500 text-center mt-4 font-mono">
            ACCESO RESTRINGIDO - SOLO PERSONAL AUTORIZADO
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SecretLoginModal;
