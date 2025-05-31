import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import { Navigate } from "react-router-dom";
import { 
  Shield, 
  Users, 
  Database, 
  Activity, 
  Eye,
  Lock,
  Skull,
  Terminal,
  Wifi,
  AlertTriangle,
  Zap,
  Server,
  Bug,
  FileText,
  Settings,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import RealAdminStats from "@/components/admin/RealAdminStats";
import { useRealAdminData } from "@/hooks/useRealAdminData";

const SecretDashboard = () => {
  const { user, loading } = useAuth();
  const { analytics, loading: analyticsLoading, error: analyticsError, refresh } = useRealAdminData();
  const [activeSection, setActiveSection] = useState("overview");
  const [systemStatus, setSystemStatus] = useState("SECURE");
  const [isStealthMode, setIsStealthMode] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-red-500 font-mono">
          <div className="animate-pulse">ACCESSING SECURE TERMINAL...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Auto-logout por inactividad
  useEffect(() => {
    const handleActivity = () => setLastActivity(Date.now());
    
    const checkInactivity = setInterval(() => {
      if (Date.now() - lastActivity > 300000) { // 5 minutos
        window.location.href = '/';
      }
    }, 1000);

    document.addEventListener('mousemove', handleActivity);
    document.addEventListener('keypress', handleActivity);

    return () => {
      document.removeEventListener('mousemove', handleActivity);
      document.removeEventListener('keypress', handleActivity);
      clearInterval(checkInactivity);
    };
  }, [lastActivity]);

  const emergencyShutdown = () => {
    if (confirm("¿ACTIVAR PROTOCOLO DE EMERGENCIA? Esta acción no se puede deshacer.")) {
      alert("PROTOCOLO DE EMERGENCIA ACTIVADO - CERRANDO SISTEMA");
      window.location.href = '/';
    }
  };

  const quickActions = [
    { title: "User Control", icon: Users, action: () => setActiveSection("users"), danger: false },
    { title: "Database", icon: Database, action: () => setActiveSection("database"), danger: false },
    { title: "System Monitor", icon: Activity, action: () => setActiveSection("monitor"), danger: false },
    { title: "Security Scan", icon: Eye, action: () => setActiveSection("security"), danger: false },
    { title: "Terminal", icon: Terminal, action: () => setActiveSection("terminal"), danger: true },
    { title: "Emergency", icon: Skull, action: emergencyShutdown, danger: true },
  ];

  return (
    <>
      <Helmet>
        <title>CLASSIFIED ACCESS - LEVEL 9</title>
        <meta name="robots" content="noindex,nofollow,nosnippet,noarchive" />
      </Helmet>
      
      <div className="min-h-screen bg-black text-green-400 font-mono overflow-hidden">
        {/* Matrix Background Effect */}
        <div className="fixed inset-0 pointer-events-none opacity-10">
          <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-black"></div>
        </div>

        {/* Header Ultra-Secreto */}
        <div className="border-b border-red-900 bg-black/90 backdrop-blur-sm relative z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Shield className="h-8 w-8 text-red-500 animate-pulse" />
                <div>
                  <h1 className="text-2xl font-bold text-red-500">CLASSIFIED SYSTEM</h1>
                  <p className="text-green-400 text-sm">SECURITY LEVEL: MAXIMUM</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Wifi className="h-4 w-4 text-green-400" />
                  <span className="text-xs">SECURE CONNECTION</span>
                </div>
                
                <Badge variant="outline" className="border-red-500 text-red-400 animate-pulse">
                  <Lock className="h-3 w-3 mr-1" />
                  {systemStatus}
                </Badge>
                
                <Button 
                  onClick={refresh}
                  className="bg-gray-800 hover:bg-gray-700 text-green-400 border border-green-600"
                  size="sm"
                  disabled={analyticsLoading}
                >
                  <RefreshCw className={`h-4 w-4 ${analyticsLoading ? 'animate-spin' : ''}`} />
                </Button>
                
                <Button 
                  onClick={() => setIsStealthMode(!isStealthMode)}
                  className="bg-gray-800 hover:bg-gray-700 text-green-400 border border-green-600"
                  size="sm"
                >
                  {isStealthMode ? "VISIBLE" : "STEALTH"}
                </Button>
                
                <div className="text-right text-xs">
                  <p className="text-green-400">{user.email}</p>
                  <p className="text-red-400">ADMIN LEVEL 9</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Bar - DATOS REALES */}
        <div className="bg-gray-900/50 border-b border-green-900 p-4">
          {analyticsLoading ? (
            <div className="grid grid-cols-4 gap-4 animate-pulse">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="text-center">
                  <div className="h-6 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded"></div>
                </div>
              ))}
            </div>
          ) : analyticsError ? (
            <div className="text-center text-red-400">
              <p>Error cargando datos: {analyticsError}</p>
            </div>
          ) : analytics ? (
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{analytics.users.total}</div>
                <div className="text-xs text-gray-400">TOTAL USERS</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{analytics.orders.pending}</div>
                <div className="text-xs text-gray-400">PENDING ORDERS</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{analytics.activity.pendingContacts}</div>
                <div className="text-xs text-gray-400">CONTACTS</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">CHF {analytics.orders.revenue.toLocaleString()}</div>
                <div className="text-xs text-gray-400">REVENUE</div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="p-6">
          <Tabs value={activeSection} onValueChange={setActiveSection} className="space-y-6">
            <TabsList className="bg-gray-900 border-green-600">
              <TabsTrigger value="overview" className="data-[state=active]:bg-green-900">OVERVIEW</TabsTrigger>
              <TabsTrigger value="users" className="data-[state=active]:bg-green-900">USER CONTROL</TabsTrigger>
              <TabsTrigger value="database" className="data-[state=active]:bg-green-900">DATABASE</TabsTrigger>
              <TabsTrigger value="monitor" className="data-[state=active]:bg-green-900">MONITOR</TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-green-900">SECURITY</TabsTrigger>
              <TabsTrigger value="terminal" className="data-[state=active]:bg-red-900">TERMINAL</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Quick Actions Grid */}
              <Card className="bg-gray-900 border-green-600">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center">
                    <Zap className="h-5 w-5 mr-2" />
                    QUICK ACCESS PANEL
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {quickActions.map((action, index) => (
                      <motion.div
                        key={action.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Button
                          onClick={action.action}
                          className={`h-20 flex-col space-y-2 w-full ${
                            action.danger 
                              ? 'bg-red-900 hover:bg-red-800 border-red-500' 
                              : 'bg-green-900 hover:bg-green-800 border-green-500'
                          }`}
                          variant="outline"
                        >
                          <action.icon className="h-6 w-6" />
                          <span className="text-xs">{action.title}</span>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stats con datos reales */}
              <RealAdminStats />
            </TabsContent>

            <TabsContent value="users">
              <Card className="bg-gray-900 border-green-600">
                <CardHeader>
                  <CardTitle className="text-green-400">USER CONTROL CENTER</CardTitle>
                </CardHeader>
                <CardContent>
                  {analytics ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-gray-800 p-4 rounded">
                          <h3 className="text-green-400 font-mono">Total Users</h3>
                          <p className="text-2xl text-white">{analytics.users.total}</p>
                        </div>
                        <div className="bg-gray-800 p-4 rounded">
                          <h3 className="text-green-400 font-mono">New Users (24h)</h3>
                          <p className="text-2xl text-white">{analytics.users.new}</p>
                        </div>
                        <div className="bg-gray-800 p-4 rounded">
                          <h3 className="text-green-400 font-mono">Active Users</h3>
                          <p className="text-2xl text-white">{analytics.users.active}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-green-400">Loading user data...</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="database">
              <Card className="bg-gray-900 border-green-600">
                <CardHeader>
                  <CardTitle className="text-green-400">DATABASE CONSOLE</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-400">Database management interface loading...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="monitor">
              <Card className="bg-gray-900 border-green-600">
                <CardHeader>
                  <CardTitle className="text-green-400">SYSTEM MONITOR</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-400">Real-time monitoring dashboard loading...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <Card className="bg-gray-900 border-green-600">
                <CardHeader>
                  <CardTitle className="text-green-400">SECURITY CENTER</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-400">Security analysis tools loading...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="terminal">
              <Card className="bg-gray-900 border-red-600">
                <CardHeader>
                  <CardTitle className="text-red-400 flex items-center">
                    <Terminal className="h-5 w-5 mr-2" />
                    SYSTEM TERMINAL - CAUTION
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black p-4 rounded border border-red-600">
                    <div className="text-green-400 font-mono">
                      <div>root@descubre-suiza:~# _</div>
                      <div className="text-red-400 text-sm mt-2">
                        WARNING: Direct system access. Unauthorized use is prohibited.
                      </div>
                      {analytics && (
                        <div className="mt-4 text-green-400">
                          <div># System Status:</div>
                          <div>- Users: {analytics.users.total}</div>
                          <div>- Orders: {analytics.orders.total}</div>
                          <div>- Revenue: CHF {analytics.orders.revenue}</div>
                          <div>- System: OPERATIONAL</div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Emergency Buttons */}
        <div className="fixed bottom-6 right-6 space-y-2">
          <Button 
            onClick={() => window.location.href = '/'}
            className="bg-red-900 hover:bg-red-800 text-white"
            size="sm"
          >
            EXIT SECURE MODE
          </Button>
        </div>
      </div>
    </>
  );
};

export default SecretDashboard;
