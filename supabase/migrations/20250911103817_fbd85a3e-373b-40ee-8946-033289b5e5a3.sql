-- Add missing columns to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS username TEXT,
ADD COLUMN IF NOT EXISTS second_name TEXT,
ADD COLUMN IF NOT EXISTS account_type TEXT,
ADD COLUMN IF NOT EXISTS transaction_code TEXT;

-- Update the handle_new_user function to store all form data
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  -- Insert into profiles table with all form data
  INSERT INTO public.profiles (
    id, 
    email, 
    first_name, 
    last_name,
    second_name,
    username,
    phone,
    country,
    account_type,
    transaction_code
  )
  VALUES (
    NEW.id, 
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'firstName', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'lastName', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'secondName', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'username', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'country', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'accountType', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'transactionCode', '')
  );
  
  -- Assign user role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  -- Create admin notification for new registration
  INSERT INTO public.admin_notifications (type, title, message, user_id)
  VALUES (
    'new_registration',
    'Nouvelle inscription',
    'Un nouvel utilisateur s''est inscrit et attend validation.',
    NEW.id
  );
  
  RETURN NEW;
END;
$$;