import React, { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Camera, Loader2, MapPin, Globe, Phone } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ProfileEditor = () => {
  const { user, refreshUser } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("Suiza");
  const [preferredLanguage, setPreferredLanguage] = useState("es");

  const countries = ["Suiza", "España", "Argentina", "México", "Colombia", "Chile", "Perú", "Otros"];
  const languages = [
    { code: "es", name: "Español" },
    { code: "en", name: "Inglés" },
    { code: "de", name: "Alemán" },
    { code: "fr", name: "Francés" },
    { code: "it", name: "Italiano" }
  ];

  useEffect(() => {
    const loadUserProfile = async () => {
      if (!user) return;

      try {
        // Obtener metadatos del usuario desde auth
        const metadata = user.user_metadata || {};
        setFirstName(metadata.first_name || "");
        setLastName(metadata.last_name || "");
        setPhone(metadata.phone || "");
        setBio(metadata.bio || "");
        setAvatarUrl(metadata.avatar_url || "");
        
        // Obtener datos adicionales del perfil usando la nueva función RLS
        const { data: profileData, error } = await supabase.rpc('get_current_user_profile');
          
        if (error) {
          console.error("Error al cargar perfil:", error);
          return;
        }
        
        if (profileData) {
          // Si hay datos en el perfil, usarlos para llenar el formulario
          setFirstName(profileData.first_name || metadata.first_name || "");
          setLastName(profileData.last_name || metadata.last_name || "");
          setAddress(profileData.address || "");
          setCity(profileData.city || "");
          setCountry(profileData.country || "Suiza");
          setPreferredLanguage(profileData.preferred_language || "es");
        }
      } catch (error) {
        console.error("Error al cargar datos del perfil:", error);
      }
    };

    loadUserProfile();
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setLoading(true);
      
      // Actualizar metadatos del usuario en auth
      const { data, error } = await supabase.auth.updateUser({
        data: {
          first_name: firstName,
          last_name: lastName,
          phone: phone,
          bio: bio,
          avatar_url: avatarUrl,
        }
      });

      if (error) throw error;
      
      // Actualizar datos adicionales en la tabla profiles usando las nuevas políticas
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          first_name: firstName,
          last_name: lastName,
          address: address,
          city: city,
          country: country,
          preferred_language: preferredLanguage,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
        
      if (profileError) throw profileError;

      await refreshUser();
      
      toast({
        title: "Perfil actualizado",
        description: "Tu información ha sido actualizada correctamente.",
      });
    } catch (error: any) {
      console.error("Error al actualizar perfil:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "No se pudo actualizar tu perfil. Inténtalo de nuevo.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploadingAvatar(true);
      const file = event.target.files?.[0];
      if (!file || !user) return;

      // Validar tipo y tamaño del archivo
      if (!file.type.startsWith("image/")) {
        toast({
          variant: "destructive",
          title: "Formato no válido",
          description: "Por favor sube una imagen (JPG, PNG, etc.).",
        });
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "Archivo demasiado grande",
          description: "La imagen no debe superar los 2MB.",
        });
        return;
      }

      // Crear bucket si no existe y subir la imagen
      const bucket = "avatars";
      const { data: bucketData, error: bucketError } = await supabase.storage.getBucket(bucket);
      
      if (bucketError && bucketError.message.includes("not found")) {
        await supabase.storage.createBucket(bucket, {
          public: true,
        });
      }
      
      const filePath = `${user.id}-${Math.random().toString(36).substring(2, 15)}`;
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (error) throw error;

      const { data: publicURL } = supabase.storage.from(bucket).getPublicUrl(filePath);
      setAvatarUrl(publicURL.publicUrl);
      
      // Actualizar metadatos del usuario con la nueva URL
      await supabase.auth.updateUser({
        data: { avatar_url: publicURL.publicUrl }
      });

      await refreshUser();
      
      toast({
        title: "Imagen actualizada",
        description: "Tu foto de perfil ha sido actualizada.",
      });
    } catch (error: any) {
      console.error("Error al subir avatar:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "No se pudo subir la imagen. Inténtalo de nuevo.",
      });
    } finally {
      setUploadingAvatar(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Editar Perfil</CardTitle>
        <CardDescription>
          Actualiza tu información personal y preferencias
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUpdateProfile} className="space-y-6">
          {/* Avatar section */}
          <div className="flex flex-col items-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6">
            <div className="relative">
              <Avatar className="h-24 w-24 border-2 border-white shadow-md">
                <AvatarImage src={avatarUrl} />
                <AvatarFallback className="bg-red-100 text-red-600 text-lg">
                  {firstName && lastName 
                    ? `${firstName.charAt(0)}${lastName.charAt(0)}`
                    : user?.email?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="absolute bottom-0 right-0 rounded-full bg-red-600 p-1 shadow-sm">
                <label htmlFor="avatar-upload" className="cursor-pointer">
                  {uploadingAvatar ? (
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                  ) : (
                    <Camera className="h-4 w-4 text-white" />
                  )}
                </label>
                <input 
                  id="avatar-upload" 
                  type="file" 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleAvatarChange}
                  disabled={uploadingAvatar}
                />
              </div>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-medium">{`${firstName} ${lastName}`.trim() || user?.email || "Usuario"}</h3>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <p className="mt-1 text-xs text-gray-400">Haz click en el ícono de cámara para cambiar tu foto</p>
            </div>
          </div>

          <Separator />

          {/* Personal information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="first-name">Nombre</Label>
              <Input
                id="first-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Tu nombre"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last-name">Apellido</Label>
              <Input
                id="last-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Tu apellido"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+41 76 123 4567"
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferred-language">Idioma preferido</Label>
              <Select value={preferredLanguage} onValueChange={setPreferredLanguage}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un idioma" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Calle, número, etc."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">Ciudad</Label>
              <Input
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Tu ciudad"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">País</Label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Selecciona un país" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="bio">Sobre ti</Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Cuéntanos un poco sobre ti, tus intereses y preferencias de viaje..."
                className="h-24"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={loading}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Guardar Cambios
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProfileEditor;
