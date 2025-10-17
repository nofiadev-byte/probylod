-- Fix RLS policy for transaction insertion
-- The old policy had a circular reference that prevented inserts

DROP POLICY IF EXISTS "Users can create their own transactions" ON public.transactions;

CREATE POLICY "Users can create their own transactions"
  ON public.transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);
