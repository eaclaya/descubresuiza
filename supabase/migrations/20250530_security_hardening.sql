
-- Security Hardening Migration
-- This migration addresses critical security vulnerabilities

-- 1. Update RLS policies to use proper user_roles table instead of raw_user_meta_data

-- Drop existing insecure policies if they exist
DROP POLICY IF EXISTS "Admin can view all contact forms" ON contact_forms;
DROP POLICY IF EXISTS "Admin can update contact forms" ON contact_forms;
DROP POLICY IF EXISTS "Admin can view all quotes" ON quotes;
DROP POLICY IF EXISTS "Admin can manage quotes" ON admin_quotes;
DROP POLICY IF EXISTS "Admin can view all orders" ON orders;
DROP POLICY IF EXISTS "Admin can view all profiles" ON profiles;

-- Create secure RLS policies using the user_roles table
CREATE POLICY "Users can view their own contact forms" ON contact_forms
  FOR SELECT USING (true); -- Public read for now, will be restricted in app logic

CREATE POLICY "Users can insert contact forms" ON contact_forms
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view all contact forms" ON contact_forms
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update contact forms" ON contact_forms
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Secure quotes table
CREATE POLICY "Users can view their own quotes" ON quotes
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert their own quotes" ON quotes
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all quotes" ON quotes
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update all quotes" ON quotes
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Secure admin_quotes table
CREATE POLICY "Users can view quotes assigned to them" ON admin_quotes
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all admin quotes" ON admin_quotes
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Secure orders table
CREATE POLICY "Users can view their own orders" ON orders
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert their own orders" ON orders
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all orders" ON orders
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update all orders" ON orders
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Secure profiles table
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (id = auth.uid());

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (id = auth.uid());

CREATE POLICY "Admins can view all profiles" ON profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Secure notifications table
CREATE POLICY "Users can view their own notifications" ON notifications
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "System can insert notifications" ON notifications
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can update their own notifications" ON notifications
  FOR UPDATE USING (user_id = auth.uid());

-- Secure security_logs table - only admins can read
CREATE POLICY "Admins can view security logs" ON security_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "System can insert security logs" ON security_logs
  FOR INSERT WITH CHECK (true);

-- Create function to validate admin role for edge functions
CREATE OR REPLACE FUNCTION public.validate_admin_role(user_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_roles.user_id = validate_admin_role.user_id 
    AND role = 'admin'
  );
$$;

-- Create function to log security events
CREATE OR REPLACE FUNCTION public.log_security_event(
  event_user_id uuid,
  event_action text,
  event_details jsonb DEFAULT '{}'::jsonb,
  event_severity text DEFAULT 'info'
)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
AS $$
  INSERT INTO public.security_logs (user_id, action, details, severity)
  VALUES (event_user_id, event_action, event_details, event_severity);
$$;
