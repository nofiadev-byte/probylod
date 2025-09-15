-- Script de debug pour vérifier la configuration du stockage
-- À exécuter dans Supabase SQL Editor

-- 1. Vérifier que le bucket existe
SELECT id, name, public, file_size_limit, allowed_mime_types 
FROM storage.buckets 
WHERE id = 'transaction-documents';

-- 2. Vérifier les politiques de stockage
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'objects' AND schemaname = 'storage';

-- 3. Vérifier la table transaction_documents
SELECT table_name, column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'transaction_documents' 
ORDER BY ordinal_position;

-- 4. Vérifier les politiques sur transaction_documents
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'transaction_documents';

-- 5. Tester les permissions sur transaction_documents
SELECT grantee, table_name, privilege_type 
FROM information_schema.table_privileges 
WHERE table_name = 'transaction_documents';

-- 6. Vérifier quelques transactions récentes
SELECT id, tracking_code, required_documents, documents_submitted, created_at
FROM public.transactions 
WHERE required_documents IS NOT NULL
ORDER BY created_at DESC 
LIMIT 5;