import React from "react";
import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";

const ProfileEditor = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase()
    : user.email?.slice(0, 2).toUpperCase() || "US";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mi perfil</CardTitle>
        <CardDescription>Información básica sincronizada con la API de Laravel</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-lg font-semibold text-gray-900">{user.name || "Usuario"}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>

        <Separator />

        <div className="space-y-2 text-sm text-gray-700">
          <p><strong>Idioma preferido:</strong> {user.profile?.language_preference || "es"}</p>
          <p><strong>Rol:</strong> {(user.roles && user.roles[0]?.role) || "usuario"}</p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <p className="text-sm text-gray-700">
            ¿Necesitas actualizar tus datos? Escríbenos y nuestro equipo ajustará tu perfil en el panel de administración.
          </p>
          <Button className="mt-3 bg-red-600 hover:bg-red-700" onClick={() => navigate("/contacto")}>
            Contactar soporte
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileEditor;
