
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/components/AuthContext';
import { useSecureAdminAccess } from '@/hooks/useSecureAdminAccess';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, AlertTriangle, Clock, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SecureAdminGuardProps {
  children: React.ReactNode;
}

const SecureAdminGuard = ({ children }: SecureAdminGuardProps) => {
  const { user, isAdmin, signOut } = useAuth();
  const { isSecure, sessionExpiry } = useSecureAdminAccess();
  const [timeRemaining, setTimeRemaining] = useState<number>(0);

  useEffect(() => {
    if (sessionExpiry) {
      const interval = setInterval(() => {
        const remaining = sessionExpiry - Date.now();
        setTimeRemaining(Math.max(0, remaining));
        
        if (remaining <= 0) {
          clearInterval(interval);
          handleSecureLogout();
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [sessionExpiry]);

  const handleSecureLogout = async () => {
    await signOut();
    window.location.href = '/';
  };

  if (!user || !isAdmin || !isSecure) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="flex items-center text-red-600">
              <Shield className="h-5 w-5 mr-2" />
              Acceso Denegado
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-4">
              No tienes permisos para acceder a esta área administrativa.
            </p>
            <Button onClick={() => window.location.href = '/'}>
              Volver al Inicio
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const showWarning = timeRemaining > 0 && timeRemaining < 300000; // 5 minutes

  return (
    <div>
      {showWarning && (
        <div className="fixed top-4 right-4 z-50">
          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-yellow-600" />
                <span className="text-sm text-yellow-800">
                  Sesión expira en: {Math.ceil(timeRemaining / 60000)} min
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleSecureLogout}
                  className="text-xs"
                >
                  <LogOut className="h-3 w-3 mr-1" />
                  Cerrar Sesión
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      {children}
    </div>
  );
};

export default SecureAdminGuard;
