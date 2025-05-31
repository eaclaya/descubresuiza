
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import { Navigate } from "react-router-dom";
import { 
  Crown, 
  Database, 
  Zap, 
  Shield,
  Terminal,
  Eye,
  Users,
  Settings,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SuperDashboard = () => {
  const { user, loading } = useAuth();
  const [systemAccess, setSystemAccess] = useState("MAXIMUM");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-black">
        <div className="text-purple-400 font-mono text-center">
          <Crown className="h-12 w-12 mx-auto mb-4 animate-pulse" />
          <div className="animate-pulse">SUPER ADMIN ACCESS LOADING...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Helmet>
        <title>SUPER ADMIN - LEVEL OMEGA</title>
        <meta name="robots" content="noindex,nofollow,nosnippet,noarchive" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-purple-100">
        {/* Header Super Admin */}
        <div className="border-b border-purple-500 bg-black/50 backdrop-blur-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Crown className="h-10 w-10 text-purple-400 animate-pulse" />
                <div>
                  <h1 className="text-3xl font-bold text-purple-400">SUPER ADMIN CONSOLE</h1>
                  <p className="text-purple-300">UNLIMITED ACCESS - LEVEL OMEGA</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-purple-400 text-purple-300 animate-pulse">
                  <Shield className="h-3 w-3 mr-1" />
                  {systemAccess}
                </Badge>
                <div className="text-right">
                  <p className="text-purple-300">{user.email}</p>
                  <p className="text-purple-400 font-bold">SUPER ADMIN</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Control Total del Sistema */}
            <Card className="bg-purple-900/30 border-purple-500">
              <CardHeader>
                <CardTitle className="text-purple-300 flex items-center">
                  <Database className="h-5 w-5 mr-2" />
                  SYSTEM CONTROL
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-purple-700 hover:bg-purple-600 text-white">
                  <Zap className="h-4 w-4 mr-2" />
                  Force Restart System
                </Button>
                <Button className="w-full bg-red-700 hover:bg-red-600 text-white">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Emergency Shutdown
                </Button>
                <Button className="w-full bg-indigo-700 hover:bg-indigo-600 text-white">
                  <Terminal className="h-4 w-4 mr-2" />
                  Root Terminal
                </Button>
              </CardContent>
            </Card>

            {/* Gestión Avanzada */}
            <Card className="bg-purple-900/30 border-purple-500">
              <CardHeader>
                <CardTitle className="text-purple-300 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  ADVANCED MANAGEMENT
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-blue-700 hover:bg-blue-600 text-white">
                  <Eye className="h-4 w-4 mr-2" />
                  User Surveillance
                </Button>
                <Button className="w-full bg-green-700 hover:bg-green-600 text-white">
                  <Database className="h-4 w-4 mr-2" />
                  Database Manager
                </Button>
                <Button className="w-full bg-yellow-700 hover:bg-yellow-600 text-white">
                  <Settings className="h-4 w-4 mr-2" />
                  System Config
                </Button>
              </CardContent>
            </Card>

            {/* Panel de Información */}
            <Card className="bg-purple-900/30 border-purple-500">
              <CardHeader>
                <CardTitle className="text-purple-300">SYSTEM INFO</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Access Level</span>
                    <Badge className="bg-purple-700 text-purple-100">OMEGA</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Permissions</span>
                    <Badge className="bg-green-700 text-green-100">UNLIMITED</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Security</span>
                    <Badge className="bg-red-700 text-red-100">MAXIMUM</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Panel Principal */}
          <Card className="mt-6 bg-purple-900/30 border-purple-500">
            <CardHeader>
              <CardTitle className="text-purple-300 text-xl">SUPER ADMIN CONTROL PANEL</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Crown className="h-16 w-16 mx-auto text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold text-purple-300 mb-2">UNLIMITED ACCESS GRANTED</h3>
                <p className="text-purple-400">You have complete control over all system functions</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Exit Button */}
        <div className="fixed bottom-6 right-6">
          <Button 
            onClick={() => window.location.href = '/'}
            className="bg-purple-700 hover:bg-purple-600 text-white"
          >
            EXIT SUPER MODE
          </Button>
        </div>
      </div>
    </>
  );
};

export default SuperDashboard;
