
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Lock, Mail, User, Shield, AlertTriangle, Eye, EyeOff } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageWithFallback from "@/components/ImageWithFallback";
import { useAuth } from "@/components/AuthContext";
import { useAdminRole } from "@/hooks/useAdminRole";
import { useNavigate } from "react-router-dom";
import { useSecurityLogger } from "@/hooks/useSecurityLogger";
import { validateEmail, validatePassword, validateName, rateLimitCheck } from "@/utils/inputValidation";

const AdminSetup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [setupDisabled, setSetupDisabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  
  const { toast } = useToast();
  const { user } = useAuth();
  const { isAdmin } = useAdminRole();
  const navigate = useNavigate();
  const { logSecurityEvent } = useSecurityLogger();

  // Enhanced security checks
  useEffect(() => {
    const checkSetupSecurity = async () => {
      try {
        // Check if any admin already exists
        const { data: adminRoles, error } = await supabase
          .from('user_roles')
          .select('id, user_id, created_at')
          .eq('role', 'admin')
          .limit(1);

        if (adminRoles && adminRoles.length > 0) {
          setSetupDisabled(true);
          
          // Log security event for attempted access to disabled setup
          await logSecurityEvent(
            'ADMIN_SETUP_ACCESS_BLOCKED',
            { 
              reason: 'Admin already exists',
              existingAdminCount: adminRoles.length 
            },
            'warning'
          );
        }

        // Check rate limiting
        const rateLimitKey = 'admin_setup_page_access';
        if (!rateLimitCheck(rateLimitKey, 10, 3600000)) { // 10 attempts per hour
          setIsBlocked(true);
          await logSecurityEvent(
            'ADMIN_SETUP_RATE_LIMITED',
            { rateLimitKey },
            'warning'
          );
        }
      } catch (error) {
        console.error('Error checking admin setup security:', error);
        await logSecurityEvent(
          'ADMIN_SETUP_SECURITY_CHECK_ERROR',
          { error: error instanceof Error ? error.message : 'Unknown error' },
          'error'
        );
      }
    };

    checkSetupSecurity();
  }, [logSecurityEvent]);

  // Redirect admins away from this page
  useEffect(() => {
    if (user && isAdmin) {
      logSecurityEvent(
        'ADMIN_SETUP_REDIRECT',
        { reason: 'Already authenticated admin' },
        'info'
      );
      navigate('/admin/dashboard');
    }
  }, [user, isAdmin, navigate, logSecurityEvent]);

  // Generate secure password
  const generateSecurePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let result = '';
    for (let i = 0; i < 16; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
  };

  const validateForm = () => {
    if (!validateName(firstName)) {
      toast({
        variant: "destructive",
        title: "Nombre inválido",
        description: "El nombre debe contener solo letras y tener entre 1-50 caracteres.",
      });
      return false;
    }

    if (!validateName(lastName)) {
      toast({
        variant: "destructive",
        title: "Apellido inválido",
        description: "El apellido debe contener solo letras y tener entre 1-50 caracteres.",
      });
      return false;
    }

    if (!validateEmail(email)) {
      toast({
        variant: "destructive",
        title: "Email inválido",
        description: "Por favor, introduce un email válido.",
      });
      return false;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      toast({
        variant: "destructive",
        title: "Contraseña inválida",
        description: passwordError,
      });
      return false;
    }

    return true;
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (setupDisabled) {
      toast({
        variant: "destructive",
        title: "Configuración bloqueada",
        description: "Ya existe un administrador en el sistema.",
      });
      return;
    }

    if (isBlocked) {
      toast({
        variant: "destructive",
        title: "Acceso bloqueado",
        description: "Demasiados intentos. Inténtalo más tarde.",
      });
      return;
    }

    // Rate limiting check
    if (!rateLimitCheck('admin_setup_attempt', 3, 1800000)) { // 3 attempts per 30 min
      setIsBlocked(true);
      await logSecurityEvent(
        'ADMIN_SETUP_RATE_LIMITED',
        { attempts: failedAttempts + 1 },
        'warning'
      );
      toast({
        variant: "destructive",
        title: "Demasiados intentos",
        description: "Por favor, espera antes de intentar nuevamente.",
      });
      return;
    }

    if (!validateForm()) {
      setFailedAttempts(prev => prev + 1);
      return;
    }

    setIsLoading(true);
    
    try {
      // Create the user account
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            name: `${firstName.trim()} ${lastName.trim()}`,
            first_name: firstName.trim(),
            last_name: lastName.trim(),
          },
        },
      });

      if (error) {
        await logSecurityEvent(
          'ADMIN_SETUP_SIGNUP_FAILED',
          { 
            email: email.trim().toLowerCase(),
            error: error.message 
          },
          'error'
        );
        throw error;
      }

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
          
          await logSecurityEvent(
            'ADMIN_ROLE_ASSIGNMENT_FAILED',
            { 
              userId: data.user.id,
              email: email.trim().toLowerCase(),
              error: roleError.message 
            },
            'error'
          );
          
          throw new Error('Error asignando rol de administrador');
        }

        // Log successful admin creation
        await logSecurityEvent(
          'ADMIN_ACCOUNT_CREATED',
          { 
            userId: data.user.id,
            email: email.trim().toLowerCase(),
            createdVia: 'admin_setup_page'
          },
          'info'
        );

        setSuccess(true);
        setSetupDisabled(true);
        
        toast({
          title: "Cuenta de administrador creada",
          description: "La cuenta se ha creado exitosamente. Por favor, guarda las credenciales de forma segura.",
        });
      }
    } catch (error: any) {
      console.error("Error creating admin:", error);
      setFailedAttempts(prev => prev + 1);
      
      await logSecurityEvent(
        'ADMIN_SETUP_FAILED',
        { 
          email: email.trim().toLowerCase(),
          error: error.message,
          attempt: failedAttempts + 1
        },
        'warning'
      );
      
      toast({
        variant: "destructive",
        title: "Error al crear cuenta",
        description: error.message || "Error desconocido",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isBlocked) {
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
            <div className="bg-white shadow-lg rounded-xl p-8 text-center border-2 border-red-200">
              <AlertTriangle className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Acceso Bloqueado</h1>
              <p className="text-gray-600 mb-6">
                Se han detectado demasiados intentos de acceso. Por razones de seguridad, 
                esta página ha sido temporalmente bloqueada.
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
              <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
                <p className="text-sm text-red-800 font-semibold mb-2">
                  ⚠️ IMPORTANTE: Guarda estas credenciales de forma segura
                </p>
                <div className="text-sm text-gray-700 space-y-1">
                  <p><strong>Email:</strong> {email}</p>
                  <p><strong>Contraseña:</strong> {password}</p>
                </div>
              </div>
              <Button 
                onClick={() => navigate('/login')} 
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
            <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-200">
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
                    <Label htmlFor="first-name">Nombre *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        id="first-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="pl-10"
                        required
                        maxLength={50}
                        pattern="[a-zA-ZàáâäãåąčćęèéêëėįìíîïłńòóôöõøùúûüųūÿýżźñçčšžÀÁÂÄÃÅĄĆČĖĘÈÉÊËÌÍÎÏĮŁŃÒÓÔÖÕØÙÚÛÜŲŪŸÝŻŹÑßÇŒÆČŠŽ∂ð\s'-]{1,50}"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Apellido *</Label>
                    <Input
                      id="last-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      maxLength={50}
                      pattern="[a-zA-ZàáâäãåąčćęèéêëėįìíîïłńòóôöõøùúûüųūÿýżźñçčšžÀÁÂÄÃÅĄĆČĖĘÈÉÊËÌÍÎÏĮŁŃÒÓÔÖÕØÙÚÛÜŲŪŸÝŻŹÑßÇŒÆČŠŽ∂ð\s'-]{1,50}"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email de Administrador *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="admin-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                      maxLength={254}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="admin-password">Contraseña *</Label>
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      onClick={generateSecurePassword}
                      className="text-xs p-0 h-auto"
                    >
                      Generar Segura
                    </Button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                      minLength={8}
                      maxLength={72}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Mínimo 8 caracteres, debe incluir mayúscula, minúscula y número
                  </p>
                </div>
                
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                  <div className="space-y-2">
                    <p className="text-sm text-red-800 font-semibold">
                      🔒 Advertencias de Seguridad:
                    </p>
                    <ul className="text-xs text-red-700 space-y-1">
                      <li>• Esta página se deshabilitará automáticamente tras crear el primer admin</li>
                      <li>• Guarda las credenciales de forma segura</li>
                      <li>• Intentos múltiples fallidos bloquearán el acceso</li>
                      <li>• El acceso está limitado por tiempo y frecuencia</li>
                    </ul>
                  </div>
                </div>

                {failedAttempts > 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                    <p className="text-sm text-yellow-800">
                      ⚠️ Intentos fallidos: {failedAttempts}/5
                    </p>
                  </div>
                )}
                
                <Button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700" 
                  disabled={isLoading || setupDisabled || isBlocked}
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
