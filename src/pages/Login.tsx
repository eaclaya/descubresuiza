
import { useState, useEffect } from "react";
import { useNavigate, Link, Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TabsContent, Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, Lock, Mail, UserPlus, User, AlertCircle, Shield } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import ImageWithFallback from "@/components/ImageWithFallback";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useRateLimiter } from "@/hooks/useRateLimiter";
import { useSecureAdminAccess } from "@/hooks/useSecureAdminAccess";
import { useInputSanitization } from "@/hooks/useInputSanitization";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeTab, setActiveTab] = useState("login");
  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { validatePasswordStrength, logSecurityEvent } = useSecureAdminAccess();
  const { sanitizeInput } = useInputSanitization();

  const rateLimiter = useRateLimiter({
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000,
    blockDurationMs: 30 * 60 * 1000,
  });

  const from = location.state?.from?.pathname || "/dashboard";

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const registered = params.get("registered");
    if (registered === "true") {
      setSuccess("Cuenta creada con éxito. Por favor, inicia sesión con tus credenciales.");
      setActiveTab("login");
    }
  }, [location]);

  if (user) {
    return <Navigate to={from} replace />;
  }

  const getClientIdentifier = () => {
    return email || 'anonymous';
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    const identifier = getClientIdentifier();
    const sanitizedEmail = sanitizeInput(email, { maxLength: 255 });

    if (rateLimiter.isBlocked(identifier)) {
      const timeRemaining = rateLimiter.getBlockTimeRemaining(identifier);
      const minutesRemaining = Math.ceil(timeRemaining / 60000);
      setError(`Demasiados intentos fallidos. Inténtalo de nuevo en ${minutesRemaining} minutos.`);
      setIsLoading(false);
      return;
    }
    
    try {
      if (!sanitizedEmail || !password) {
        throw new Error("Por favor, ingresa tu correo electrónico y contraseña.");
      }
      
      const signInResult = await signIn(sanitizedEmail, password);
      
      if (signInResult.error) {
        const { remainingAttempts } = rateLimiter.recordAttempt(identifier);
        
        if (remainingAttempts > 0) {
          setError(`${signInResult.error}. Intentos restantes: ${remainingAttempts}`);
        } else {
          setError("Cuenta bloqueada temporalmente por seguridad.");
        }
        
        await supabase.rpc('log_security_event', {
          event_user_id: null,
          event_action: 'FAILED_LOGIN_ATTEMPT',
          event_details: {
            email: sanitizedEmail,
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            ip_attempt: true
          },
          event_severity: 'warning'
        });
        
        setIsLoading(false);
        return;
      }

      rateLimiter.reset(identifier);
      
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) {
        await supabase.from('notifications').insert([
          {
            user_id: userData.user.id,
            title: "¡Bienvenido de nuevo!",
            message: "Nos alegra verte de nuevo en Descubre Suiza.",
            type: "success",
          }
        ]);

        await supabase.rpc('log_security_event', {
          event_user_id: userData.user.id,
          event_action: 'SUCCESSFUL_LOGIN',
          event_details: {
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent
          },
          event_severity: 'info'
        });
      }
      
      navigate(from, { replace: true });
      
    } catch (err: any) {
      console.error("Error inesperado:", err);
      setError(err.message || "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    try {
      const sanitizedEmail = sanitizeInput(email, { maxLength: 255 });
      const sanitizedFirstName = sanitizeInput(firstName, { maxLength: 100 });
      const sanitizedLastName = sanitizeInput(lastName, { maxLength: 100 });
      
      if (!sanitizedEmail || !password) {
        setError("Por favor, ingresa tu correo electrónico y contraseña.");
        setIsLoading(false);
        return;
      }
      
      if (!sanitizedFirstName || !sanitizedLastName) {
        setError("Por favor, ingresa tu nombre y apellido.");
        setIsLoading(false);
        return;
      }

      const passwordValidation = validatePasswordStrength(password);
      if (!passwordValidation.isValid) {
        setError(`Contraseña no segura: ${passwordValidation.errors.join(', ')}`);
        setIsLoading(false);
        return;
      }
      
      await signUp(sanitizedEmail, password, `${sanitizedFirstName} ${sanitizedLastName}`);
      
      setSuccess("Cuenta creada con éxito. Por favor verifica tu email y luego inicia sesión.");
      setActiveTab("login");
      
      setFirstName("");
      setLastName("");
      
      navigate("/login?registered=true");
      
    } catch (err: any) {
      console.error("Error inesperado:", err);
      setError(err.message || "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Iniciar Sesión | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Inicia sesión o crea una cuenta en Descubre Suiza para una experiencia personalizada y gestionar tus reservas de tours." 
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
          <SwissProgressBar />
        </div>
        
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
                <h1 className="text-2xl font-bold text-gray-900">Bienvenido a Descubre Suiza</h1>
                <p className="text-gray-600 mt-1">Accede a tu cuenta o crea una nueva</p>
                <div className="flex items-center justify-center mt-2">
                  <Shield className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-xs text-green-600">Conexión segura</span>
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6"
                  >
                    <Alert variant="default" className="bg-green-50 border-green-200">
                      <CheckCircleIcon className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-800">¡Registro exitoso!</AlertTitle>
                      <AlertDescription className="text-green-700">
                        {success}
                      </AlertDescription>
                    </Alert>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
                  <TabsTrigger value="register">Registrarse</TabsTrigger>
                </TabsList>
                
                <TabsContent value="login">
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Correo electrónico</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="tu@email.com"
                          value={email}
                          onChange={(e) => setEmail(sanitizeInput(e.target.value, { maxLength: 255 }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <Label htmlFor="login-password">Contraseña</Label>
                        <Link to="/recuperar-contraseña" className="text-xs text-red-600 hover:underline">
                          ¿Olvidaste tu contraseña?
                        </Link>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    {error && (
                      <div className="bg-red-50 text-red-600 p-3 rounded-md flex items-start">
                        <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}
                    
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={isLoading}>
                      {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
                    </Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="register">
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="first-name">Nombre</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            id="first-name"
                            placeholder="Juan"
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
                          placeholder="Pérez"
                          value={lastName}
                          onChange={(e) => setLastName(sanitizeInput(e.target.value, { maxLength: 100 }))}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="register-email">Correo electrónico</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="register-email"
                          type="email"
                          placeholder="tu@email.com"
                          value={email}
                          onChange={(e) => setEmail(sanitizeInput(e.target.value, { maxLength: 255 }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="register-password">Contraseña Segura</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="register-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Mín. 8 caracteres, mayús, minus, números, símbolos"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      <div className="text-xs text-gray-500">
                        La contraseña debe contener mayúsculas, minúsculas, números y símbolos
                      </div>
                    </div>
                    
                    {error && (
                      <div className="bg-red-50 text-red-600 p-3 rounded-md flex items-start">
                        <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}
                    
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={isLoading}>
                      {isLoading ? "Registrando..." : "Crear Cuenta"}
                    </Button>
                    
                    <p className="text-center text-sm text-gray-500">
                      Al registrarte, aceptas nuestros{" "}
                      <Link to="/terminos-condiciones" className="text-red-600 hover:underline">
                        Términos de Servicio
                      </Link>{" "}
                      y{" "}
                      <Link to="/politica-privacidad" className="text-red-600 hover:underline">
                        Política de Privacidad
                      </Link>
                    </p>
                  </form>
                </TabsContent>
              </Tabs>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-center space-x-4">
                  <Button variant="outline" size="sm" className="text-xs">
                    <UserPlus className="mr-1 h-3 w-3" /> Crear Cuenta Empresa
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

const CheckCircleIcon = ({ className = "" }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default Login;
