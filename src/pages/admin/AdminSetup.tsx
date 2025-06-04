
import React, { useState } from "react";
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
import { useSecureAdminAccess } from "@/hooks/useSecureAdminAccess";
import { useInputSanitization } from "@/hooks/useInputSanitization";

const AdminSetup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();
  const { validatePasswordStrength, logSecurityEvent } = useSecureAdminAccess();
  const { sanitizeInput } = useInputSanitization();

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Sanitize inputs
    const sanitizedEmail = sanitizeInput(email, { maxLength: 255 });
    const sanitizedFirstName = sanitizeInput(firstName, { maxLength: 100 });
    const sanitizedLastName = sanitizeInput(lastName, { maxLength: 100 });
    
    const passwordValidation = validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      toast({
        variant: "destructive",
        title: "Contraseña no segura",
        description: passwordValidation.errors.join(', '),
        duration: 5000,
      });
      setIsLoading(false);
      return;
    }
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email: sanitizedEmail,
        password,
        options: {
          data: {
            name: `${sanitizedFirstName} ${sanitizedLastName}`,
            first_name: sanitizedFirstName,
            last_name: sanitizedLastName,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        const { error: roleError } = await supabase
          .from('user_roles')
          .insert({
            user_id: data.user.id,
            role: 'admin'
          });

        if (roleError) {
          console.error('Error assigning admin role:', roleError);
        }

        // Log admin account creation
        await supabase.rpc('log_security_event', {
          event_user_id: data.user.id,
          event_action: 'ADMIN_ACCOUNT_CREATED',
          event_details: {
            timestamp: new Date().toISOString(),
            created_email: sanitizedEmail
          },
          event_severity: 'info'
        });

        setSuccess(true);
        toast({
          title: "Cuenta de administrador creada",
          description: "La cuenta de administrador se ha creado exitosamente con medidas de seguridad mejoradas.",
          duration: 5000,
        });
      }
    } catch (error: any) {
      console.error("Error creating admin:", error);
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
                La cuenta de administrador se ha creado exitosamente con medidas de seguridad mejoradas.
              </p>
              <div className="bg-green-50 border border-green-200 p-4 rounded-md mb-6">
                <div className="flex items-center mb-2">
                  <Shield className="h-4 w-4 text-green-600 mr-2" />
                  <p className="text-sm font-medium text-green-800">Medidas de Seguridad Activas:</p>
                </div>
                <ul className="text-xs text-green-700 text-left space-y-1">
                  <li>• Contraseña segura requerida</li>
                  <li>• Verificación por roles de base de datos</li>
                  <li>• Sesiones con tiempo límite (30 min)</li>
                  <li>• Registro de eventos de seguridad</li>
                  <li>• Validación de entrada sanitizada</li>
                  <li>• Rate limiting en login</li>
                </ul>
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

              <div className="bg-green-50 border border-green-200 rounded-md p-3 mb-6">
                <div className="flex items-center">
                  <Shield className="h-4 w-4 text-green-600 mr-2" />
                  <p className="text-sm text-green-800">
                    <strong>Seguridad Mejorada:</strong> Sistema con validación sanitizada, timeout de sesión, y logging de seguridad.
                  </p>
                </div>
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
                        onChange={(e) => setFirstName(sanitizeInput(e.target.value, { maxLength: 100 }))}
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
                      onChange={(e) => setLastName(sanitizeInput(e.target.value, { maxLength: 100 }))}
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
                      onChange={(e) => setEmail(sanitizeInput(e.target.value, { maxLength: 255 }))}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Contraseña Segura</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="admin-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      placeholder="Mín. 8 caracteres con mayús, minus, números y símbolos"
                      required
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700" 
                  disabled={isLoading}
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
