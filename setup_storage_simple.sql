-- Script simplifié pour créer le stockage de documents
-- À exécuter dans Supabase SQL Editor

-- 1. Créer le bucket (si pas déjà fait via l'interface)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'transaction-documents',
  'transaction-documents', 
  true,
  5242880,
  '{"image/jpeg","image/jpg","image/png","application/pdf"}'::text[]
) ON CONFLICT (id) DO UPDATE SET
  file_size_limit = 5242880,
  allowed_mime_types = '{"image/jpeg","image/jpg","image/png","application/pdf"}'::text[];

-- 2. Supprimer les anciennes politiques s'il y en a
DROP POLICY IF EXISTS "Authenticated users can upload documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own documents" ON storage.objects;

-- 3. Créer des politiques simples
CREATE POLICY "Allow upload for authenticated users" 
ON storage.objects FOR INSERT 
WITH CHECK (
  bucket_id = 'transaction-documents' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Allow view for authenticated users" 
ON storage.objects FOR SELECT 
USING (
  bucket_id = 'transaction-documents' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Allow delete for authenticated users" 
ON storage.objects FOR DELETE 
USING (
  bucket_id = 'transaction-documents' 
  AND auth.role() = 'authenticated'
);

-- 4. Vérifier que les politiques sur transaction_documents existent
-- Ajouter une politique admin si elle n'existe pas
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'transaction_documents' 
    AND policyname = 'Admins can manage all document records'
  ) THEN
    EXECUTE 'CREATE POLICY "Admins can manage all document records" 
    ON public.transaction_documents FOR ALL 
    USING (true)'; -- Temporairement permissif pour debug
  END IF;
END $$;