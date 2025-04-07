
import { useState, useEffect } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TabsContent, Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, Lock, Mail, UserPlus, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import ImageWithFallback from "@/components/ImageWithFallback";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirigir si ya está autenticado
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      if (!email || !password) {
        throw new Error("Por favor, ingresa tu correo electrónico y contraseña.");
      }
      
      const { error: signInError } = await signIn(email, password);
      
      if (signInError) {
        console.error("Error al iniciar sesión:", signInError);
        
        // Mensajes de error personalizados
        if (signInError.message.includes("Invalid login credentials")) {
          setError("Credenciales inválidas. Por favor, verifica tu correo y contraseña.");
        } else if (signInError.message.includes("Email not confirmed")) {
          setError("Correo electrónico no confirmado. Por favor, verifica tu bandeja de entrada.");
        } else {
          setError(signInError.message);
        }
        
        toast({
          title: "Error al iniciar sesión",
          description: "Credenciales inválidas o cuenta inexistente",
          variant: "destructive"
        });
      } else {
        toast({
          title: "¡Bienvenido de nuevo!",
          description: "Has iniciado sesión correctamente."
        });
        navigate("/dashboard");
      }
    } catch (err: any) {
      console.error("Error inesperado:", err);
      setError(err.message || "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.");
      toast({
        title: "Error",
        description: "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      if (!email || !password || !firstName || !lastName) {
        setError("Por favor, completa todos los campos.");
        setIsLoading(false);
        return;
      }
      
      const { error: signUpError } = await signUp(email, password, { 
        first_name: firstName, 
        last_name: lastName 
      });
      
      if (signUpError) {
        console.error("Error al registrarse:", signUpError);
        
        // Mensajes de error personalizados
        if (signUpError.message.includes("User already registered")) {
          setError("Este correo electrónico ya está registrado. Intenta iniciar sesión.");
        } else {
          setError(signUpError.message);
        }
        
        toast({
          title: "Error al registrarse",
          description: signUpError.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "¡Registro exitoso!",
          description: "Por favor, verifica tu correo electrónico para confirmar tu cuenta."
        });
        // No redirigimos para permitir verificar el correo
      }
    } catch (err: any) {
      console.error("Error inesperado:", err);
      setError(err.message || "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.");
      toast({
        title: "Error",
        description: "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.",
        variant: "destructive"
      });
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
        
        {/* Swiss Progress Bar below header */}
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
              </div>
              
              <Tabs defaultValue="login" className="w-full">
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
                          onChange={(e) => setEmail(e.target.value)}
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
                        <Input
                          id="first-name"
                          placeholder="Juan"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last-name">Apellido</Label>
                        <Input
                          id="last-name"
                          placeholder="Pérez"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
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
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="register-password">Contraseña</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="register-password"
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

export default Login;
