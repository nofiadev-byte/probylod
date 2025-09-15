-- Script à exécuter dans l'interface Supabase pour corriger la fonction d'inscription
-- Aller dans Supabase Dashboard > SQL Editor et exécuter ce script

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Insert into profiles table with all registration fields
  INSERT INTO public.profiles (
    id, 
    email, 
    first_name, 
    second_name, 
    last_name, 
    username, 
    phone, 
    country, 
    account_type, 
    transaction_code
  )
  VALUES (
    NEW.id, 
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'second_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'last_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'username', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'country', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'account_type', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'transaction_code', '')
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