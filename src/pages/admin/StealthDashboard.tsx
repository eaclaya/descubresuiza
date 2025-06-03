
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/components/AuthContext";
import { Navigate } from "react-router-dom";
import { Eye, EyeOff, Ghost, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SecureAdminGuard from "@/components/SecureAdminGuard";

const StealthDashboard = () => {
  const { user, loading } = useAuth();
  const [stealthLevel, setStealthLevel] = useState(100);
  const [isInvisible, setIsInvisible] = useState(true);

  if (loading) {
    return <div className="min-h-screen bg-black"></div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <SecureAdminGuard>
      <Helmet>
        <title>STEALTH MODE - SECURED</title>
        <meta name="robots" content="noindex,nofollow,nosnippet,noarchive" />
      </Helmet>
      
      <div className="min-h-screen bg-black text-gray-300" style={{ opacity: isInvisible ? 0.1 : 1 }}>
        <div className="border-b border-gray-800 bg-gray-900/20">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Ghost className="h-8 w-8 text-gray-500" />
                <div>
                  <h1 className="text-xl font-mono text-gray-400">SECURED STEALTH MODE</h1>
                  <p className="text-gray-600 text-sm">INVISIBILITY: {stealthLevel}% | USER: {user.email}</p>
                </div>
              </div>
              
              <Button 
                onClick={() => setIsInvisible(!isInvisible)}
                className="bg-gray-800 hover:bg-gray-700 text-gray-300"
                size="sm"
              >
                {isInvisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Card className="bg-gray-900/20 border-gray-800">
            <CardHeader>
              <CardTitle className="text-gray-400 flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                SECURED STEALTH OPERATIONS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Ghost className="h-16 w-16 mx-auto text-gray-600 mb-4" />
                <h3 className="text-lg font-mono text-gray-400 mb-2">CORNER CLICK SEQUENCE AUTHENTICATED</h3>
                <p className="text-gray-600">Operating with enhanced security protocols</p>
                
                <div className="mt-8">
                  <Button 
                    onClick={() => window.location.href = '/'}
                    className="bg-gray-800 hover:bg-gray-700 text-gray-300"
                  >
                    SECURE VANISH
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SecureAdminGuard>
  );
};

export default StealthDashboard;
