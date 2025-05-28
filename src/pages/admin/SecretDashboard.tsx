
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
  Settings
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SecretDashboard = () => {
  const { user, loading } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");
  const [systemStatus, setSystemStatus] = useState("SECURE");
  const [realTimeData, setRealTimeData] = useState({
    activeUsers: 42,
    threats: 0,
    serverLoad: 23,
    requests: 1337
  });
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

  // Simulación de datos en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 5) - 2,
        threats: Math.max(0, prev.threats + Math.floor(Math.random() * 3) - 1),
        serverLoad: Math.max(0, Math.min(100, prev.serverLoad + Math.floor(Math.random() * 10) - 5)),
        requests: prev.requests + Math.floor(Math.random() * 20)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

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

        {/* Quick Stats Bar */}
        <div className="bg-gray-900/50 border-b border-green-900 p-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{realTimeData.activeUsers}</div>
              <div className="text-xs text-gray-400">ACTIVE USERS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{realTimeData.threats}</div>
              <div className="text-xs text-gray-400">THREATS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{realTimeData.serverLoad}%</div>
              <div className="text-xs text-gray-400">SERVER LOAD</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{realTimeData.requests}</div>
              <div className="text-xs text-gray-400">REQUESTS</div>
            </div>
          </div>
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

              {/* System Status */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-gray-900 border-green-600">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center">
                      <Server className="h-5 w-5 mr-2" />
                      SYSTEM STATUS
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Core Systems</span>
                        <Badge className="bg-green-900 text-green-400">ONLINE</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Security Layer</span>
                        <Badge className="bg-green-900 text-green-400">ACTIVE</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Database</span>
                        <Badge className="bg-green-900 text-green-400">SECURE</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Backup Systems</span>
                        <Badge className="bg-yellow-900 text-yellow-400">STANDBY</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-green-600">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      RECENT ALERTS
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-yellow-400">Failed login attempt</span>
                        <span className="text-xs text-gray-400">2 min ago</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-green-400">System backup completed</span>
                        <span className="text-xs text-gray-400">15 min ago</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-400">New user registration</span>
                        <span className="text-xs text-gray-400">1 hour ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="users">
              <Card className="bg-gray-900 border-green-600">
                <CardHeader>
                  <CardTitle className="text-green-400">USER CONTROL CENTER</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-400">Advanced user management panel loading...</p>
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
