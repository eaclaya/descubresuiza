
import { useState, useEffect } from "react";
import { useNavigate, Link, Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TabsContent, Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, Lock, Mail, UserPlus, User, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import ImageWithFallback from "@/components/ImageWithFallback";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useTranslation } from "@/context/LanguageContext";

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
  const { t } = useTranslation();

  // Check if there's a redirect parameter in the URL
  const from = location.state?.from?.pathname || "/en/dashboard";

  // When the page loads, check if there's a successful registration message
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const registered = params.get("registered");
    if (registered === "true") {
      setSuccess("Account created successfully. Please log in with your credentials.");
      setActiveTab("login");
    }
  }, [location]);

  // Redirect if already authenticated
  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    try {
      if (!email || !password) {
        throw new Error("Please enter your email and password.");
      }
      
      await signIn(email, password);
      // No need to handle the error here, as signIn already handles it internally
      
      // Create welcome notification
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) {
        await supabase.from('notifications').insert([
          {
            user_id: userData.user.id,
            title: "Welcome back!",
            message: "We're glad to see you again at Discover Switzerland.",
            type: "success",
          }
        ]);
      }
      
      // Redirect to dashboard or the page the user came from
      navigate(from, { replace: true });
      
    } catch (err: any) {
      console.error("Unexpected error:", err);
      setError(err.message || "An unexpected error occurred. Please try again.");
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
      if (!email || !password) {
        setError("Please enter your email and password.");
        setIsLoading(false);
        return;
      }
      
      if (!firstName || !lastName) {
        setError("Please enter your first and last name.");
        setIsLoading(false);
        return;
      }
      
      await signUp(email, password, `${firstName} ${lastName}`);
      
      // Show success message and redirect to the login page
      setSuccess("Account created successfully. Please verify your email and then log in.");
      setActiveTab("login");
      
      // Clear the registration form
      setFirstName("");
      setLastName("");
      
      // Redirect with successful registration parameter
      navigate("/en/login?registered=true");
      
    } catch (err: any) {
      console.error("Unexpected error:", err);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <html lang="en" />
        <title>Login | Discover Switzerland</title>
        <meta name="description" content="Log in to your Discover Switzerland account to manage your bookings, view your tour history, and more." />
        <link rel="canonical" href="https://descubresuiza.com/en/login" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/login" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/login" />
      </Helmet>

      <Header />

      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>

      <main className="flex-grow flex items-center justify-center bg-gray-50">
        <div className="container max-w-5xl px-4 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="hidden md:block">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="relative h-full"
              >
                <ImageWithFallback
                  src="/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png"
                  fallbackSrc="/placeholder.svg"
                  alt="Beautiful Swiss Alps landscape"
                  className="rounded-2xl shadow-lg object-cover h-[500px] w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl flex flex-col justify-end p-6">
                  <h2 className="text-white text-2xl font-bold mb-2">Discover the magic of Switzerland</h2>
                  <p className="text-white/90">Private tours with expert local guides</p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="text-center mb-8">
                <img
                  src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
                  alt="Discover Switzerland Logo"
                  className="h-12 mx-auto mb-4"
                />
                <h1 className="text-2xl font-bold text-gray-900">Welcome to Discover Switzerland</h1>
                <p className="text-gray-600 mt-2">Login to access your account</p>
              </div>

              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid grid-cols-2 mb-8">
                  <TabsTrigger value="login">{t.common.auth.login}</TabsTrigger>
                  <TabsTrigger value="register">{t.common.auth.register}</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  {error && (
                    <Alert variant="destructive" className="mb-6">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {success && (
                    <Alert variant="default" className="border-green-200 bg-green-50 mb-6">
                      <AlertTitle className="text-green-800">Success</AlertTitle>
                      <AlertDescription className="text-green-700">{success}</AlertDescription>
                    </Alert>
                  )}

                  <form onSubmit={handleSignIn}>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">{t.common.forms.email}</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label htmlFor="password">{t.common.forms.password}</Label>
                          <Link
                            to="/en/forgot-password"
                            className="text-xs text-red-600 hover:underline"
                          >
                            {t.common.auth.forgotPassword}
                          </Link>
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700"
                        disabled={isLoading}
                      >
                        {isLoading ? "Logging in..." : t.common.auth.login}
                      </Button>
                    </div>

                    <div className="mt-6 text-center text-sm">
                      <span className="text-gray-600">{t.common.auth.dontHaveAccount}</span>{" "}
                      <button
                        type="button"
                        onClick={() => setActiveTab("register")}
                        className="text-red-600 hover:underline focus:outline-none"
                      >
                        {t.common.auth.createAccount}
                      </button>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent value="register">
                  {error && (
                    <Alert variant="destructive" className="mb-6">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <form onSubmit={handleSignUp}>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">{t.common.forms.firstName}</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                              id="firstName"
                              type="text"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="lastName">{t.common.forms.lastName}</Label>
                          <Input
                            id="lastName"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-email">{t.common.forms.email}</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            id="register-email"
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-password">{t.common.forms.password}</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            id="register-password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10"
                            required
                            minLength={8}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Password must be at least 8 characters
                        </p>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 flex items-center justify-center"
                        disabled={isLoading}
                      >
                        <UserPlus className="mr-2 h-4 w-4" />
                        {isLoading ? "Creating account..." : t.common.auth.createAccount}
                      </Button>
                    </div>

                    <div className="mt-6 text-center text-sm">
                      <span className="text-gray-600">{t.common.auth.alreadyHaveAccount}</span>{" "}
                      <button
                        type="button"
                        onClick={() => setActiveTab("login")}
                        className="text-red-600 hover:underline focus:outline-none"
                      >
                        {t.common.auth.login}
                      </button>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
