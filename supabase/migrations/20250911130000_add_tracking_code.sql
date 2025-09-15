-- Add tracking code field to transactions table
ALTER TABLE public.transactions 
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

-- Create trigger to auto-generate tracking code on insert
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