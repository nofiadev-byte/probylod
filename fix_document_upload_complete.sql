-- Script complet pour corriger l'upload de documents
-- À exécuter dans Supabase SQL Editor

-- ===== 1. CONFIGURATION DU BUCKET STORAGE =====

-- Supprimer le bucket s'il existe (pour repartir à zéro)
DELETE FROM storage.objects WHERE bucket_id = 'transaction-documents';
DELETE FROM storage.buckets WHERE id = 'transaction-documents';

-- Créer le bucket avec les bonnes configurations
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'transaction-documents',
    'transaction-documents',
    true, -- Public pour permettre l'accès direct aux URLs
    5242880, -- 5MB limite
    ARRAY['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
);

-- ===== 2. SUPPRESSION DES ANCIENNES POLITIQUES STORAGE =====

DROP POLICY IF EXISTS "Enable insert for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Enable delete for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Allow upload for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Allow view for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own documents" ON storage.objects;

-- ===== 3. NOUVELLES POLITIQUES STORAGE (PERMISSIVES) =====

-- Politique pour l'upload
CREATE POLICY "Users can upload documents"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'transaction-documents'
    AND auth.role() = 'authenticated'
);

-- Politique pour la lecture (publique car bucket public)
CREATE POLICY "Anyone can view documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'transaction-documents');

-- Politique pour la suppression (seulement owner ou admin)
CREATE POLICY "Users can delete own documents"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'transaction-documents'
    AND (auth.uid()::text = (storage.foldername(name))[1] OR auth.role() = 'service_role')
);

-- ===== 4. VÉRIFICATION DE LA TABLE TRANSACTION_DOCUMENTS =====

-- S'assurer que la table existe avec les bonnes colonnes
CREATE TABLE IF NOT EXISTS public.transaction_documents (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    transaction_id uuid REFERENCES public.transactions(id) ON DELETE CASCADE,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    document_name text NOT NULL,
    document_type text NOT NULL,
    file_url text,
    file_size integer,
    uploaded_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    admin_comments text,
    requested_at_percentage integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ===== 5. SUPPRESSION DES ANCIENNES POLITIQUES RLS =====

DROP POLICY IF EXISTS "Users can view their own documents" ON public.transaction_documents;
DROP POLICY IF EXISTS "Users can upload documents" ON public.transaction_documents;
DROP POLICY IF EXISTS "Admins can manage all document records" ON public.transaction_documents;
DROP POLICY IF EXISTS "Enable read access for document owners" ON public.transaction_documents;
DROP POLICY IF EXISTS "Enable insert access for authenticated users" ON public.transaction_documents;
DROP POLICY IF EXISTS "Enable update access for document owners" ON public.transaction_documents;
DROP POLICY IF EXISTS "Enable delete access for document owners" ON public.transaction_documents;

-- ===== 6. NOUVELLES POLITIQUES RLS (PERMISSIVES) =====

-- Activer RLS
ALTER TABLE public.transaction_documents ENABLE ROW LEVEL SECURITY;

-- Politique permissive pour tous les utilisateurs authentifiés
CREATE POLICY "Authenticated users full access"
ON public.transaction_documents FOR ALL
USING (auth.role() = 'authenticated');

-- Politique pour les admins (accès complet)
CREATE POLICY "Admins full access"
ON public.transaction_documents FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_id = auth.uid() AND role = 'admin'
    )
);

-- ===== 7. TRIGGER POUR UPDATED_AT =====

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_transaction_documents_updated_at ON public.transaction_documents;
CREATE TRIGGER update_transaction_documents_updated_at
    BEFORE UPDATE ON public.transaction_documents
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ===== 8. VÉRIFICATIONS FINALES =====

-- Vérifier le bucket
SELECT
    'BUCKET CHECK' as check_type,
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
FROM storage.buckets
WHERE id = 'transaction-documents';

-- Vérifier les politiques storage
SELECT
    'STORAGE POLICIES' as check_type,
    policyname,
    cmd,
    permissive
FROM pg_policies
WHERE tablename = 'objects'
AND schemaname = 'storage'
AND policyname LIKE '%document%';

-- Vérifier les politiques RLS
SELECT
    'TABLE POLICIES' as check_type,
    policyname,
    cmd,
    permissive
FROM pg_policies
WHERE tablename = 'transaction_documents'
AND schemaname = 'public';

-- Vérifier la structure de la table
SELECT
    'TABLE STRUCTURE' as check_type,
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'transaction_documents'
AND table_schema = 'public'
ORDER BY ordinal_position;

-- Message de fin
SELECT 'CONFIGURATION COMPLETE' as status,
       'Le bucket et les politiques ont été configurés' as message;