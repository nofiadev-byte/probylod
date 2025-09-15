-- Add additional fields needed for withdrawals to transactions table
ALTER TABLE public.transactions 
ADD COLUMN IF NOT EXISTS beneficiary_name TEXT,
ADD COLUMN IF NOT EXISTS country TEXT,
ADD COLUMN IF NOT EXISTS transfer_type TEXT DEFAULT 'standard';

-- The existing account_holder_name can be used as beneficiary_name if needed