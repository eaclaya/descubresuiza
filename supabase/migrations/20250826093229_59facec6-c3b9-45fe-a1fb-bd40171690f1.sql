-- Harden contact_forms RLS: remove anonymous inserts and ensure RLS is enabled
ALTER TABLE public.contact_forms ENABLE ROW LEVEL SECURITY;

-- Remove anonymous insert policy
DROP POLICY IF EXISTS "Permitir inserciones anónimas" ON public.contact_forms;

-- (Optional) Keep existing admin policies as-is; no public SELECT allowed.
-- No new INSERT policy is added so only service role (Edge Functions) can insert.
