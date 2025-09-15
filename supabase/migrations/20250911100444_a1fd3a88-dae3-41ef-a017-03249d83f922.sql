-- Fix search_path security issue by updating the function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Insert into profiles table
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

-- Create storage bucket for user documents
INSERT INTO storage.buckets (id, name, public) 
VALUES ('user-documents', 'user-documents', false);

-- Create storage policies for user documents
CREATE POLICY "Users can view their own documents" 
ON storage.objects FOR SELECT 
USING (
  bucket_id = 'user-documents' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can upload their own documents" 
ON storage.objects FOR INSERT 
WITH CHECK (
  bucket_id = 'user-documents' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can update their own documents" 
ON storage.objects FOR UPDATE 
USING (
  bucket_id = 'user-documents' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own documents" 
ON storage.objects FOR DELETE 
USING (
  bucket_id = 'user-documents' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Admins can manage all documents" 
ON storage.objects FOR ALL 
USING (
  bucket_id = 'user-documents' AND 
  public.has_role(auth.uid(), 'admin')
);

-- Add function to create transaction notifications
CREATE OR REPLACE FUNCTION public.notify_admin_new_transaction()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Create admin notification for new transaction
  INSERT INTO public.admin_notifications (type, title, message, user_id, transaction_id)
  VALUES (
    'new_transaction',
    'Nouvelle transaction',
    'Une nouvelle transaction a été initiée et nécessite une validation.',
    NEW.user_id,
    NEW.id
  );
  
  RETURN NEW;
END;
$$;

-- Create trigger for new transaction notifications
CREATE TRIGGER on_transaction_created
  AFTER INSERT ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.notify_admin_new_transaction();

-- Add function to notify when documents are uploaded
CREATE OR REPLACE FUNCTION public.notify_admin_document_uploaded()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  transaction_user_id UUID;
BEGIN
  -- Get the user_id from the transaction
  SELECT user_id INTO transaction_user_id
  FROM public.transactions
  WHERE id = NEW.transaction_id;
  
  -- Create admin notification for document upload
  INSERT INTO public.admin_notifications (type, title, message, user_id, transaction_id)
  VALUES (
    'document_uploaded',
    'Document uploadé',
    'Un utilisateur a uploadé un document pour sa transaction.',
    transaction_user_id,
    NEW.transaction_id
  );
  
  RETURN NEW;
END;
$$;

-- Create trigger for document upload notifications
CREATE TRIGGER on_document_uploaded
  AFTER UPDATE OF file_url ON public.transaction_documents
  FOR EACH ROW 
  WHEN (OLD.file_url IS NULL AND NEW.file_url IS NOT NULL)
  EXECUTE FUNCTION public.notify_admin_document_uploaded();