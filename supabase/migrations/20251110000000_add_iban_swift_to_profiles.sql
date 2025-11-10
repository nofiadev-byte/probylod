-- Add IBAN and SWIFT code fields to profiles table
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS iban TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS swift_code TEXT;

-- Create index on iban for fast lookups during authentication
CREATE INDEX IF NOT EXISTS idx_profiles_iban ON public.profiles(iban);

-- Function to generate a unique IBAN (French format: FR76 + 23 digits)
CREATE OR REPLACE FUNCTION public.generate_unique_iban()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_iban TEXT;
  iban_exists BOOLEAN;
BEGIN
  LOOP
    -- Generate French IBAN: FR76 followed by 23 random digits
    -- Format: FR76 XXXX XXXX XXXX XXXX XXXX XXX
    new_iban := 'FR76' ||
                LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0') ||
                LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0') ||
                LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0') ||
                LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0') ||
                LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0') ||
                LPAD(FLOOR(RANDOM() * 1000)::TEXT, 3, '0');

    -- Check if IBAN already exists
    SELECT EXISTS(SELECT 1 FROM public.profiles WHERE iban = new_iban) INTO iban_exists;

    -- If unique, exit loop
    EXIT WHEN NOT iban_exists;
  END LOOP;

  RETURN new_iban;
END;
$$;

-- Function to generate SWIFT code (LLOYDS bank format)
-- Format: LLOYDFR followed by 2 random letters and 1 random digit
CREATE OR REPLACE FUNCTION public.generate_swift_code()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  swift TEXT;
BEGIN
  -- Base SWIFT for Lloyds France
  swift := 'LLOYDFR' ||
           SUBSTRING(chars FROM (FLOOR(RANDOM() * 26) + 1)::INT FOR 1) ||
           SUBSTRING(chars FROM (FLOOR(RANDOM() * 26) + 1)::INT FOR 1) ||
           FLOOR(RANDOM() * 10)::TEXT;

  RETURN swift;
END;
$$;

-- Update existing function to include IBAN and SWIFT generation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_iban TEXT;
  user_swift TEXT;
BEGIN
  -- Generate unique IBAN and SWIFT
  user_iban := public.generate_unique_iban();
  user_swift := public.generate_swift_code();

  -- Insert into profiles table with IBAN and SWIFT
  INSERT INTO public.profiles (
    id,
    email,
    first_name,
    last_name,
    phone,
    country,
    iban,
    swift_code
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'last_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', NULL),
    COALESCE(NEW.raw_user_meta_data ->> 'country', NULL),
    user_iban,
    user_swift
  );

  -- Assign user role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id, role) DO NOTHING;

  -- Create admin notification for new registration
  INSERT INTO public.admin_notifications (type, title, message, user_id)
  VALUES (
    'new_registration',
    'New Registration',
    'A new user has registered and is awaiting validation.',
    NEW.id
  );

  RETURN NEW;
END;
$$;

-- Function to find user by IBAN for authentication
CREATE OR REPLACE FUNCTION public.get_user_email_by_iban(user_iban TEXT)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_email TEXT;
BEGIN
  -- Remove spaces from IBAN for comparison
  user_iban := REPLACE(user_iban, ' ', '');

  -- Find email by IBAN
  SELECT email INTO user_email
  FROM public.profiles
  WHERE REPLACE(iban, ' ', '') = user_iban;

  RETURN user_email;
END;
$$;

-- Grant necessary permissions
GRANT EXECUTE ON FUNCTION public.generate_unique_iban() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.generate_swift_code() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_user_email_by_iban(TEXT) TO authenticated, anon, service_role;

-- Backfill existing users with IBAN and SWIFT (if any exist without them)
DO $$
DECLARE
  profile_record RECORD;
BEGIN
  FOR profile_record IN
    SELECT id FROM public.profiles WHERE iban IS NULL
  LOOP
    UPDATE public.profiles
    SET
      iban = public.generate_unique_iban(),
      swift_code = public.generate_swift_code()
    WHERE id = profile_record.id;
  END LOOP;
END $$;
