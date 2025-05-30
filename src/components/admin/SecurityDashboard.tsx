
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertTriangle, Users, Eye, Activity, Lock } from 'lucide-react';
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
  severity: string;
}

const SecurityDashboard = () => {
  const { data: securityLogs, isLoading } = useQuery({
    queryKey: ['security-logs'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from('security_logs')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(100);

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
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getActionBadgeColor = (action: string, severity: string = 'info') => {
    if (severity === 'critical') {
      return 'bg-red-500 text-white border-red-600';
    }
    if (severity === 'error' || action.includes('FAILED') || action.includes('ERROR')) {
      return 'bg-red-100 text-red-800 border-red-200';
    }
    if (severity === 'warning' || action.includes('UNAUTHORIZED') || action.includes('BLOCKED')) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
    if (action.includes('LOGIN') || action.includes('SUCCESS') || action.includes('CREATED')) {
      return 'bg-green-100 text-green-800 border-green-200';
    }
    return 'bg-blue-100 text-blue-800 border-blue-200';
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Activity className="h-4 w-4 text-blue-500" />;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  // Calculate security metrics
  const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const recentLogs = securityLogs?.filter(log => new Date(log.timestamp) > last24Hours) || [];
  
  const criticalEvents = recentLogs.filter(log => log.severity === 'critical').length;
  const errorEvents = recentLogs.filter(log => log.severity === 'error').length;
  const warningEvents = recentLogs.filter(log => log.severity === 'warning').length;
  const unauthorizedAttempts = recentLogs.filter(log => 
    log.action.includes('UNAUTHORIZED') || log.action.includes('BLOCKED')
  ).length;
  const successfulLogins = recentLogs.filter(log => 
    log.action.includes('LOGIN_SUCCESS') || log.action.includes('ADMIN_ACCESS_VERIFIED')
  ).length;

  const securityStatus = criticalEvents > 0 ? 'critical' : 
                        errorEvents > 0 ? 'error' :
                        warningEvents > 0 ? 'warning' : 'secure';

  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className={`${
          securityStatus === 'critical' ? 'bg-red-50 border-red-200' :
          securityStatus === 'error' ? 'bg-orange-50 border-orange-200' :
          securityStatus === 'warning' ? 'bg-yellow-50 border-yellow-200' :
          'bg-green-50 border-green-200'
        }`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${
                  securityStatus === 'critical' ? 'text-red-600' :
                  securityStatus === 'error' ? 'text-orange-600' :
                  securityStatus === 'warning' ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  Estado de Seguridad
                </p>
                <p className={`text-2xl font-bold ${
                  securityStatus === 'critical' ? 'text-red-800' :
                  securityStatus === 'error' ? 'text-orange-800' :
                  securityStatus === 'warning' ? 'text-yellow-800' :
                  'text-green-800'
                }`}>
                  {securityStatus === 'critical' ? 'Crítico' :
                   securityStatus === 'error' ? 'Error' :
                   securityStatus === 'warning' ? 'Alerta' : 'Seguro'}
                </p>
              </div>
              <Shield className={`h-8 w-8 ${
                securityStatus === 'critical' ? 'text-red-600' :
                securityStatus === 'error' ? 'text-orange-600' :
                securityStatus === 'warning' ? 'text-yellow-600' :
                'text-green-600'
              }`} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Accesos Autorizados</p>
                <p className="text-2xl font-bold text-blue-800">{successfulLogins}</p>
                <p className="text-xs text-blue-600">Últimas 24h</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className={`${unauthorizedAttempts > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${unauthorizedAttempts > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  Intentos No Autorizados
                </p>
                <p className={`text-2xl font-bold ${unauthorizedAttempts > 0 ? 'text-red-800' : 'text-green-800'}`}>
                  {unauthorizedAttempts}
                </p>
                <p className={`text-xs ${unauthorizedAttempts > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  Últimas 24h
                </p>
              </div>
              <Lock className={`h-8 w-8 ${unauthorizedAttempts > 0 ? 'text-red-600' : 'text-green-600'}`} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">Eventos Totales</p>
                <p className="text-2xl font-bold text-purple-800">{recentLogs.length}</p>
                <p className="text-xs text-purple-600">Últimas 24h</p>
              </div>
              <Activity className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Security Alerts */}
      {(criticalEvents > 0 || errorEvents > 0) && (
        <Card className="bg-red-50 border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center text-red-800">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Alertas de Seguridad Activas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {criticalEvents > 0 && (
                <div className="bg-red-100 border border-red-300 rounded p-3">
                  <p className="text-sm font-semibold text-red-800">
                    🚨 {criticalEvents} eventos críticos detectados en las últimas 24 horas
                  </p>
                </div>
              )}
              {errorEvents > 0 && (
                <div className="bg-orange-100 border border-orange-300 rounded p-3">
                  <p className="text-sm font-semibold text-orange-800">
                    ⚠️ {errorEvents} errores de seguridad detectados en las últimas 24 horas
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security Logs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Eye className="h-5 w-5 mr-2" />
            Registro de Seguridad en Tiempo Real
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {securityLogs && securityLogs.length > 0 ? (
              securityLogs.map((log) => (
                <div key={log.id} className="flex items-start justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {getSeverityIcon(log.severity)}
                      <Badge className={getActionBadgeColor(log.action, log.severity)}>
                        {log.action.replace(/_/g, ' ')}
                      </Badge>
                      <span className="text-sm text-gray-600">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                      {log.severity && log.severity !== 'info' && (
                        <Badge variant="outline" className="text-xs">
                          {log.severity.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 space-y-1">
                      <div>
                        Usuario: {log.user_id ? `${log.user_id.substring(0, 8)}...` : 'Sistema/Anónimo'}
                      </div>
                      {log.details && Object.keys(log.details).length > 0 && (
                        <div className="bg-white p-2 rounded border text-xs">
                          <strong>Detalles:</strong>
                          <pre className="mt-1 whitespace-pre-wrap">
                            {JSON.stringify(log.details, null, 2)}
                          </pre>
                        </div>
                      )}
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
