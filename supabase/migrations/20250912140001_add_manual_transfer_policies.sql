-- Step 3: Create policies for manual transfers
-- This must be done after the enum value is committed

-- Update transaction policies to allow admins to create transactions with null user_id
-- for manual transfers created by administrators
CREATE POLICY "Admins can create manual transfers"
  ON public.transactions FOR INSERT
  WITH CHECK (
    public.has_role(auth.uid(), 'admin') AND type = 'manual_transfer'
  );

-- Update the RLS policy to allow admins to view manual transfers with null user_id
DROP POLICY IF EXISTS "Admins can manage all transactions" ON public.transactions;
CREATE POLICY "Admins can manage all transactions"
  ON public.transactions FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));