
-- Crear tabla para eventos de seguridad
CREATE TABLE IF NOT EXISTS public.security_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  details JSONB DEFAULT '{}',
  severity TEXT DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'error')),
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE public.security_events ENABLE ROW LEVEL SECURITY;

-- Solo admins pueden ver eventos de seguridad
CREATE POLICY "Only admins can view security events"
ON public.security_events
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Crear función para logging de eventos de seguridad
CREATE OR REPLACE FUNCTION public.log_security_event(
  event_user_id UUID DEFAULT NULL,
  event_action TEXT DEFAULT '',
  event_details JSONB DEFAULT '{}',
  event_severity TEXT DEFAULT 'info'
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.security_events (
    user_id,
    action,
    details,
    severity,
    ip_address,
    user_agent
  ) VALUES (
    event_user_id,
    event_action,
    event_details,
    event_severity,
    COALESCE(event_details->>'ip_address', 'unknown'),
    COALESCE(event_details->>'user_agent', 'unknown')
  );
END;
$$;

-- Crear índices para mejor performance
CREATE INDEX IF NOT EXISTS idx_security_events_user_id ON public.security_events(user_id);
CREATE INDEX IF NOT EXISTS idx_security_events_action ON public.security_events(action);
CREATE INDEX IF NOT EXISTS idx_security_events_created_at ON public.security_events(created_at);
CREATE INDEX IF NOT EXISTS idx_security_events_severity ON public.security_events(severity);
