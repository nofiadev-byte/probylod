-- Script final pour configurer le bucket de stockage
-- À exécuter dans Supabase SQL Editor

-- 1. Vérifier et créer le bucket s'il n'existe pas
DO $$
BEGIN
    -- Créer le bucket s'il n'existe pas
    IF NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'transaction-documents') THEN
        INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
        VALUES (
            'transaction-documents',
            'transaction-documents',
            true,
            5242880, -- 5MB
            ARRAY['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
        );
        RAISE NOTICE 'Bucket transaction-documents créé';
    ELSE
        RAISE NOTICE 'Bucket transaction-documents existe déjà';
    END IF;
END $$;

-- 2. Supprimer les anciennes politiques storage
DROP POLICY IF EXISTS "Allow upload for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Allow view for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete for authenticated users" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload documents" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own documents" ON storage.objects;

-- 3. Créer des politiques de storage simples et permissives
CREATE POLICY "Enable insert for authenticated users" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'transaction-documents' 
        AND auth.role() = 'authenticated'
    );

CREATE POLICY "Enable read for authenticated users" ON storage.objects
    FOR SELECT USING (
        bucket_id = 'transaction-documents'
        AND auth.role() = 'authenticated'
    );

CREATE POLICY "Enable delete for authenticated users" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'transaction-documents'
        AND auth.role() = 'authenticated'
    );

-- 4. Vérifier les politiques créées
SELECT schemaname, tablename, policyname, permissive, roles, cmd 
FROM pg_policies 
WHERE tablename = 'objects' AND schemaname = 'storage'
AND policyname LIKE '%transaction%';

-- 5. Vérifier le bucket
SELECT id, name, public, file_size_limit, allowed_mime_types 
FROM storage.buckets 
WHERE id = 'transaction-documents';