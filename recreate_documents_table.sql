-- Script pour recréer complètement la table transaction_documents
-- À exécuter dans Supabase SQL Editor

-- 1. Supprimer la table existante (attention: supprime les données!)
DROP TABLE IF EXISTS public.transaction_documents CASCADE;

-- 2. Recréer la table avec la bonne structure
CREATE TABLE public.transaction_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID NOT NULL REFERENCES public.transactions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    document_name TEXT NOT NULL,
    document_type TEXT NOT NULL,
    file_url TEXT,
    file_size INTEGER,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    admin_comments TEXT
);

-- 3. Activer RLS
ALTER TABLE public.transaction_documents ENABLE ROW LEVEL SECURITY;

-- 4. Créer les politiques RLS
CREATE POLICY "Users can view their own documents" ON public.transaction_documents
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can upload their own documents" ON public.transaction_documents
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents" ON public.transaction_documents
    FOR DELETE USING (auth.uid() = user_id);

-- 5. Politique pour les admins (si la table user_roles existe)
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'user_roles') THEN
        EXECUTE 'CREATE POLICY "Admins can manage all document records" 
        ON public.transaction_documents FOR ALL 
        USING (EXISTS (
          SELECT 1 FROM user_roles 
          WHERE user_id = auth.uid() 
          AND role = ''admin''
        ))';
    END IF;
END $$;

-- 6. Créer les index pour améliorer les performances
CREATE INDEX idx_transaction_documents_transaction_id ON public.transaction_documents(transaction_id);
CREATE INDEX idx_transaction_documents_user_id ON public.transaction_documents(user_id);
CREATE INDEX idx_transaction_documents_status ON public.transaction_documents(status);

-- 7. Accorder les permissions
GRANT ALL ON public.transaction_documents TO authenticated;
GRANT USAGE ON SCHEMA public TO authenticated;

-- 8. Vérifier que la table a été créée correctement
SELECT table_name, column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'transaction_documents' 
ORDER BY ordinal_position;