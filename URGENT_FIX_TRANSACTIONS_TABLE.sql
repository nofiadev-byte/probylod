-- ========================================
-- URGENT: Fix transactions table schema
-- ========================================
-- This SQL adds all missing columns to the transactions table
-- Execute this in your Supabase SQL Editor NOW

-- Add missing columns if they don't exist
ALTER TABLE public.transactions
ADD COLUMN IF NOT EXISTS bank_name TEXT,
ADD COLUMN IF NOT EXISTS account_holder_name TEXT,
ADD COLUMN IF NOT EXISTS iban TEXT,
ADD COLUMN IF NOT EXISTS swift_code TEXT,
ADD COLUMN IF NOT EXISTS beneficiary_name TEXT,
ADD COLUMN IF NOT EXISTS country TEXT,
ADD COLUMN IF NOT EXISTS transfer_type TEXT DEFAULT 'standard',
ADD COLUMN IF NOT EXISTS tracking_code TEXT UNIQUE;

-- Create function to generate tracking code
CREATE OR REPLACE FUNCTION generate_tracking_code()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
    code TEXT;
    exists_check INT;
BEGIN
    LOOP
        -- Generate a tracking code: TRK + 6 digits + 2 letters
        code := 'TRK' ||
                LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0') ||
                CHR(65 + FLOOR(RANDOM() * 26)) ||
                CHR(65 + FLOOR(RANDOM() * 26));

        -- Check if code already exists
        SELECT COUNT(*) INTO exists_check
        FROM public.transactions
        WHERE tracking_code = code;

        -- If code doesn't exist, break the loop
        IF exists_check = 0 THEN
            EXIT;
        END IF;
    END LOOP;

    RETURN code;
END;
$$;

-- Create trigger function to auto-generate tracking code
CREATE OR REPLACE FUNCTION set_tracking_code()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    -- Only generate tracking code if not provided
    IF NEW.tracking_code IS NULL THEN
        NEW.tracking_code := generate_tracking_code();
    END IF;

    RETURN NEW;
END;
$$;

-- Create trigger
DROP TRIGGER IF EXISTS auto_tracking_code ON public.transactions;
CREATE TRIGGER auto_tracking_code
    BEFORE INSERT ON public.transactions
    FOR EACH ROW
    EXECUTE FUNCTION set_tracking_code();

-- Fix the RLS policy for transaction insertion
DROP POLICY IF EXISTS "Users can create their own transactions" ON public.transactions;

CREATE POLICY "Users can create their own transactions"
  ON public.transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Verify the columns exist
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'transactions'
  AND table_schema = 'public'
ORDER BY ordinal_position;
