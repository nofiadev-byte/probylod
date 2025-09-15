-- Add sender information fields to transactions table
-- for manual transfers to store complete transfer details

-- Add sender bank details
ALTER TABLE public.transactions 
ADD COLUMN IF NOT EXISTS sender_bank_name TEXT,
ADD COLUMN IF NOT EXISTS sender_account_holder_name TEXT,
ADD COLUMN IF NOT EXISTS sender_iban TEXT;

-- Rename existing fields to be more explicit about being receiver fields
ALTER TABLE public.transactions 
RENAME COLUMN bank_name TO receiver_bank_name;

ALTER TABLE public.transactions 
RENAME COLUMN account_holder_name TO receiver_account_holder_name;

ALTER TABLE public.transactions 
RENAME COLUMN iban TO receiver_iban;

-- Update column comments
COMMENT ON COLUMN public.transactions.sender_bank_name IS 'Bank name of the sender (for manual transfers)';
COMMENT ON COLUMN public.transactions.sender_account_holder_name IS 'Account holder name of the sender (for manual transfers)';
COMMENT ON COLUMN public.transactions.sender_iban IS 'IBAN of the sender (for manual transfers)';
COMMENT ON COLUMN public.transactions.receiver_bank_name IS 'Bank name of the receiver';
COMMENT ON COLUMN public.transactions.receiver_account_holder_name IS 'Account holder name of the receiver';
COMMENT ON COLUMN public.transactions.receiver_iban IS 'IBAN of the receiver';