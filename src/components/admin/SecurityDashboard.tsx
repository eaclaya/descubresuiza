
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertTriangle, Users, Eye } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface SecurityLog {
  id: string;
  user_id: string | null;
  action: string;
  details: any;
  ip_address: string | null;
  user_agent: string | null;
  timestamp: string;
}

const SecurityDashboard = () => {
  const { data: securityLogs, isLoading } = useQuery({
    queryKey: ['security-logs'],
    queryFn: async () => {
      try {
        // Use any to bypass TypeScript type checking for now
        const { data, error } = await (supabase as any)
          .from('security_logs')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(50);

        if (error) {
          console.error('Error fetching security logs:', error);
          return [];
        }
        
        return (data || []) as SecurityLog[];
      } catch (err) {
        console.error('Failed to fetch security logs:', err);
        return [];
      }
    },
  });

  const getActionBadgeColor = (action: string) => {
    if (action.includes('FAILED') || action.includes('UNAUTHORIZED')) {
      return 'bg-red-100 text-red-800 border-red-200';
    }
    if (action.includes('LOGIN') || action.includes('ACCESS')) {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    }
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  const recentFailures = securityLogs?.filter(log => 
    log.action.includes('FAILED') || log.action.includes('UNAUTHORIZED')
  ).length || 0;

  const recentLogins = securityLogs?.filter(log => 
    log.action.includes('LOGIN_SUCCESS')
  ).length || 0;

  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Sistema Seguro</p>
                <p className="text-2xl font-bold text-green-800">Activo</p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Inicios de Sesión</p>
                <p className="text-2xl font-bold text-blue-800">{recentLogins}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className={`${recentFailures > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${recentFailures > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  Intentos Fallidos
                </p>
                <p className={`text-2xl font-bold ${recentFailures > 0 ? 'text-red-800' : 'text-green-800'}`}>
                  {recentFailures}
                </p>
              </div>
              <AlertTriangle className={`h-8 w-8 ${recentFailures > 0 ? 'text-red-600' : 'text-green-600'}`} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Logs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Eye className="h-5 w-5 mr-2" />
            Registro de Seguridad
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {securityLogs && securityLogs.length > 0 ? (
              securityLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <Badge className={getActionBadgeColor(log.action)}>
                        {log.action}
                      </Badge>
                      <span className="text-sm text-gray-600">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      IP: {log.ip_address || 'unknown'} | User: {log.user_id || 'Anonymous'}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No hay registros de seguridad</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecurityDashboard;
