import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Lock, Mail, User, Shield, AlertTriangle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageWithFallback from "@/components/ImageWithFallback";
import { useAuth } from "@/components/AuthContext";
import { useAdminRole } from "@/hooks/useAdminRole";
import { useNavigate } from "react-router-dom";

const AdminSetup = () => {
  const [email, setEmail] = useState("admin@descubresuiza.com");
  const [password, setPassword] = useState("admin123456");
  const [firstName, setFirstName] = useState("Admin");
  const [lastName, setLastName] = useState("Descubre Suiza");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [setupDisabled, setSetupDisabled] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const { isAdmin } = useAdminRole();
  const navigate = useNavigate();

  // Check if admin already exists
  useEffect(() => {
    const checkExistingAdmin = async () => {
      try {
        const { data, error } = await supabase
          .from('user_roles')
          .select('id')
          .eq('role', 'admin')
          .limit(1);

        if (data && data.length > 0) {
          setSetupDisabled(true);
        }
      } catch (error) {
        console.error('Error checking for existing admin:', error);
      }
    };

    checkExistingAdmin();
  }, []);

  // Redirect admins away from this page
  useEffect(() => {
    if (user && isAdmin) {
      navigate('/admin/dashboard');
    }
  }, [user, isAdmin, navigate]);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (setupDisabled) {
      toast({
        variant: "destructive",
        title: "Configuración bloqueada",
        description: "Ya existe un administrador en el sistema.",
        duration: 5000,
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Create the user account
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: `${firstName} ${lastName}`,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        // Assign admin role
        const { error: roleError } = await supabase
          .from('user_roles')
          .insert({
            user_id: data.user.id,
            role: 'admin'
          });

        if (roleError) {
          console.error('Error assigning admin role:', roleError);
          throw new Error('Error asignando rol de administrador');
        }

        // Log security event
        await supabase.from('security_logs').insert({
          user_id: data.user.id,
          action: 'ADMIN_ACCOUNT_CREATED',
          details: { 
            email: email,
            created_via: 'admin_setup'
          },
          severity: 'info'
        });

        setSuccess(true);
        setSetupDisabled(true);
        
        toast({
          title: "Cuenta de administrador creada",
          description: "La cuenta de administrador se ha creado exitosamente.",
          duration: 5000,
        });
      }
    } catch (error: any) {
      console.error("Error creating admin:", error);
      
      // Log failed attempt
      await supabase.from('security_logs').insert({
        action: 'ADMIN_SETUP_FAILED',
        details: { 
          email: email,
          error: error.message
        },
        severity: 'warning'
      });
      
      toast({
        variant: "destructive",
        title: "Error al crear cuenta de administrador",
        description: error.message,
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (setupDisabled) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center bg-gradient-to-b from-gray-50 to-white py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md w-full mx-4"
          >
            <div className="bg-white shadow-lg rounded-xl p-8 text-center">
              <AlertTriangle className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Configuración Bloqueada</h1>
              <p className="text-gray-600 mb-6">
                Ya existe un administrador configurado en el sistema. Esta página ya no está disponible por razones de seguridad.
              </p>
              <Button 
                onClick={() => navigate('/')} 
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Volver al Inicio
              </Button>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center bg-gradient-to-b from-gray-50 to-white py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md w-full mx-4"
          >
            <div className="bg-white shadow-lg rounded-xl p-8 text-center">
              <Shield className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-4">¡Cuenta Creada!</h1>
              <p className="text-gray-600 mb-6">
                La cuenta de administrador se ha creado exitosamente.
              </p>
              <div className="bg-gray-50 p-4 rounded-md mb-6">
                <p className="text-sm text-gray-700">
                  <strong>Email:</strong> {email}<br />
                  <strong>Contraseña:</strong> {password}
                </p>
              </div>
              <Button 
                onClick={() => window.location.href = '/login'} 
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Ir a Iniciar Sesión
              </Button>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Configuración de Administrador | Descubre Suiza</title>
        <meta name="description" content="Configurar cuenta de administrador para Descubre Suiza" />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow flex items-center justify-center bg-gradient-to-b from-gray-50 to-white py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md w-full mx-4"
          >
            <div className="bg-white shadow-lg rounded-xl p-8">
              <div className="text-center mb-8">
                <ImageWithFallback 
                  src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                  alt="Descubre Suiza Logo" 
                  className="w-36 h-auto mx-auto mb-4"
                  fallbackSrc="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png"
                />
                <Shield className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-gray-900">Configurar Administrador</h1>
                <p className="text-gray-600 mt-1">Crear cuenta de administrador del sistema</p>
              </div>
              
              <form onSubmit={handleCreateAdmin} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">Nombre</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        id="first-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Apellido</Label>
                    <Input
                      id="last-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Correo de Administrador</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="admin-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Contraseña</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="admin-password"
                      type="text"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                  <p className="text-sm text-red-800">
                    <strong>Advertencia de Seguridad:</strong> Esta página se deshabilitará automáticamente después de crear el primer administrador.
                  </p>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700" 
                  disabled={isLoading || setupDisabled}
                >
                  {isLoading ? "Creando cuenta..." : "Crear Cuenta de Administrador"}
                </Button>
              </form>
            </div>
          </motion.div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default AdminSetup;
