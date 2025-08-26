-- Fix critical security vulnerability: contact_forms table is publicly readable
-- This allows unauthorized access to customer personal information

-- First, ensure RLS is enabled (it should be already)
ALTER TABLE public.contact_forms ENABLE ROW LEVEL SECURITY;

-- Drop any overly permissive policies
DROP POLICY IF EXISTS "Anyone can read contact forms" ON public.contact_forms;
DROP POLICY IF EXISTS "Public can read contact forms" ON public.contact_forms;

-- Create secure policies for contact_forms
-- 1. Allow anonymous users to submit contact forms (INSERT only)
CREATE POLICY "Anonymous users can submit contact forms"
ON public.contact_forms
FOR INSERT
WITH CHECK (true);

-- 2. Only admins can view all contact forms
CREATE POLICY "Only admins can view contact forms"
ON public.contact_forms
FOR SELECT
USING (is_current_user_admin());

-- 3. Only admins can update contact form status
CREATE POLICY "Only admins can update contact forms"
ON public.contact_forms
FOR UPDATE
USING (is_current_user_admin())
WITH CHECK (is_current_user_admin());

-- 4. Only admins can delete contact forms (if needed)
CREATE POLICY "Only admins can delete contact forms"
ON public.contact_forms
FOR DELETE
USING (is_current_user_admin());

-- Verify that authenticated users cannot read other users' contact forms
-- (This prevents any authenticated non-admin user from accessing the data)