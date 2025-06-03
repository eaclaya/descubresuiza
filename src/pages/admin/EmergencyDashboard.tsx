
import React from "react";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/components/AuthContext";
import { Navigate } from "react-router-dom";
import { AlertTriangle, Skull, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SecureAdminGuard from "@/components/SecureAdminGuard";

const EmergencyDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-900">
        <div className="text-red-300 font-mono text-center">
          <AlertTriangle className="h-12 w-12 mx-auto mb-4 animate-pulse" />
          <div className="animate-pulse">EMERGENCY ACCESS LOADING...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <SecureAdminGuard>
      <Helmet>
        <title>EMERGENCY ACCESS - SECURED</title>
        <meta name="robots" content="noindex,nofollow,nosnippet,noarchive" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-red-900 to-black text-red-100">
        <div className="border-b border-red-500 bg-black/50 backdrop-blur-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-center">
              <Skull className="h-10 w-10 text-red-400 animate-pulse mr-4" />
              <h1 className="text-3xl font-bold text-red-400 animate-pulse">EMERGENCY PROTOCOL SECURED</h1>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Card className="bg-red-900/30 border-red-500 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-red-300 text-center flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 mr-2" />
                SECURED EMERGENCY CONTROLS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="bg-red-800 p-4 rounded border border-red-600 mb-6">
                  <p className="text-red-200 font-mono">
                    EMERGENCY ACCESS SECURED<br/>
                    AUTHENTICATED USER: {user.email}<br/>
                    PROCEED WITH ENHANCED SECURITY
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <Button className="bg-red-700 hover:bg-red-600 text-white h-16 text-lg">
                  <Zap className="h-6 w-6 mr-2" />
                  EMERGENCY SYSTEM RESTART
                </Button>
                
                <Button className="bg-yellow-700 hover:bg-yellow-600 text-white h-16 text-lg">
                  <AlertTriangle className="h-6 w-6 mr-2" />
                  ACTIVATE BACKUP SYSTEMS
                </Button>
                
                <Button className="bg-gray-700 hover:bg-gray-600 text-white h-16 text-lg">
                  <Skull className="h-6 w-6 mr-2" />
                  LOCKDOWN PROTOCOL
                </Button>
              </div>

              <div className="text-center mt-8">
                <Button 
                  onClick={() => window.location.href = '/'}
                  className="bg-green-700 hover:bg-green-600 text-white"
                >
                  CANCEL EMERGENCY MODE
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SecureAdminGuard>
  );
};

export default EmergencyDashboard;
