-- Step 1: Add manual_transfer to transaction_type enum
-- This must be done in a separate transaction from using the enum value
ALTER TYPE public.transaction_type ADD VALUE 'manual_transfer';

-- Step 2: Allow null user_id for manual transfers
-- This can be done in the same transaction
ALTER TABLE public.transactions 
ALTER COLUMN user_id DROP NOT NULL;

-- Add comment to clarify manual transfers can have null user_id
COMMENT ON COLUMN public.transactions.user_id IS 'User who initiated the transaction. Can be NULL for manual transfers created by admins.';