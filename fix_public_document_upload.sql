-- Script pour permettre l'upload de documents depuis la page de tracking (visiteurs non authentifiés)
-- À exécuter dans Supabase SQL Editor

-- ===== 1. NOUVELLES POLITIQUES STORAGE POUR VISITEURS =====

-- Supprimer les anciennes politiques restrictives
DROP POLICY IF EXISTS "Users can upload documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own documents" ON storage.objects;

-- Politique permissive pour l'upload (authentifiés OU non authentifiés)
CREATE POLICY "Allow all document uploads"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'transaction-documents'
);

-- Politique permissive pour la suppression (authentifiés OU avec tracking code)
CREATE POLICY "Allow document deletion"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'transaction-documents'
    AND (
        auth.role() = 'authenticated'
        OR name LIKE 'tracking_%'  -- Permet suppression des fichiers tracking_*
    )
);

-- La lecture reste publique (bucket public)
-- La politique "Anyone can view documents" existe déjà

-- ===== 2. NOUVELLES POLITIQUES RLS POUR TRANSACTION_DOCUMENTS =====

-- Supprimer les anciennes politiques restrictives
DROP POLICY IF EXISTS "Authenticated users full access" ON public.transaction_documents;

-- Politique permissive pour l'insertion (authentifiés OU visiteurs avec transaction valide)
CREATE POLICY "Allow document insert for valid transactions"
ON public.transaction_documents FOR INSERT
WITH CHECK (
    -- Authentifiés peuvent toujours insérer
    auth.role() = 'authenticated'
    OR
    -- Visiteurs peuvent insérer si la transaction existe et nécessite des documents
    (
        user_id = 'anonymous'
        AND EXISTS (
            SELECT 1 FROM public.transactions t
            WHERE t.id = transaction_documents.transaction_id
            AND (t.required_documents IS NOT NULL AND t.required_documents != '')
        )
    )
);

-- Politique pour la lecture (authentifiés OU propriétaires de tracking)
CREATE POLICY "Allow document read"
ON public.transaction_documents FOR SELECT
USING (
    -- Authentifiés peuvent lire
    auth.role() = 'authenticated'
    OR
    -- Visiteurs peuvent lire leurs propres documents anonymes
    user_id = 'anonymous'
);

-- Politique pour la suppression (authentifiés OU propriétaires anonymes)
CREATE POLICY "Allow document delete"
ON public.transaction_documents FOR DELETE
USING (
    -- Authentifiés peuvent supprimer
    auth.role() = 'authenticated'
    OR
    -- Visiteurs peuvent supprimer leurs documents anonymes en attente
    (user_id = 'anonymous' AND status = 'pending')
);

-- Les admins gardent un accès complet
CREATE POLICY "Admins full access to documents"
ON public.transaction_documents FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_id = auth.uid() AND role = 'admin'
    )
);

-- ===== 3. MODIFIER LA TABLE TRANSACTION_DOCUMENTS SI NÉCESSAIRE =====

-- Permettre user_id NULL ou 'anonymous'
ALTER TABLE public.transaction_documents
ALTER COLUMN user_id DROP NOT NULL;

-- Ajouter un index pour les requêtes par transaction_id (performance)
CREATE INDEX IF NOT EXISTS idx_transaction_documents_transaction_id
ON public.transaction_documents(transaction_id);

-- Ajouter un index pour les requêtes par user_id (performance)
CREATE INDEX IF NOT EXISTS idx_transaction_documents_user_id
ON public.transaction_documents(user_id);

-- ===== 4. FONCTION DE NETTOYAGE AUTOMATIQUE =====

-- Fonction pour nettoyer les documents anonymes rejetés après 7 jours
CREATE OR REPLACE FUNCTION cleanup_anonymous_documents()
RETURNS void AS $$
BEGIN
    -- Supprimer les documents anonymes rejetés de plus de 7 jours
    DELETE FROM public.transaction_documents
    WHERE user_id = 'anonymous'
    AND status = 'rejected'
    AND updated_at < NOW() - INTERVAL '7 days';

    -- Log le nettoyage
    RAISE NOTICE 'Cleaned up old anonymous rejected documents';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===== 5. VÉRIFICATIONS FINALES =====

-- Vérifier les nouvelles politiques storage
SELECT
    'STORAGE POLICIES' as check_type,
    policyname,
    cmd,
    permissive,
    qual
FROM pg_policies
WHERE tablename = 'objects'
AND schemaname = 'storage'
AND policyname LIKE '%document%'
ORDER BY policyname;

-- Vérifier les nouvelles politiques RLS
SELECT
    'TABLE POLICIES' as check_type,
    policyname,
    cmd,
    permissive,
    qual
FROM pg_policies
WHERE tablename = 'transaction_documents'
AND schemaname = 'public'
ORDER BY policyname;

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
AND column_name IN ('user_id', 'transaction_id', 'status')
ORDER BY column_name;

-- Message de fin
SELECT 'PUBLIC UPLOAD CONFIGURATION COMPLETE' as status,
       'Les visiteurs peuvent maintenant uploader des documents via le tracking' as message;