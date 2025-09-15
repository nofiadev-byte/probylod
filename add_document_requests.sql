-- Script pour ajouter les champs de demande de documents
-- À exécuter dans Supabase SQL Editor

-- Ajouter les colonnes pour la gestion des documents requis
ALTER TABLE public.transactions 
ADD COLUMN IF NOT EXISTS required_documents TEXT,
ADD COLUMN IF NOT EXISTS document_description TEXT,
ADD COLUMN IF NOT EXISTS document_deadline TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS documents_submitted BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS admin_document_notes TEXT;

-- Créer une table pour stocker les documents uploadés par les clients
CREATE TABLE IF NOT EXISTS public.transaction_documents (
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

-- Activer RLS sur la nouvelle table
ALTER TABLE public.transaction_documents ENABLE ROW LEVEL SECURITY;

-- Créer les politiques pour transaction_documents
CREATE POLICY "Users can view their own documents" ON public.transaction_documents
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can upload their own documents" ON public.transaction_documents
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Créer un index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_transaction_documents_transaction_id ON public.transaction_documents(transaction_id);
CREATE INDEX IF NOT EXISTS idx_transaction_documents_user_id ON public.transaction_documents(user_id);

-- Accorder les permissions
GRANT ALL ON public.transaction_documents TO authenticated;
GRANT USAGE ON SCHEMA public TO authenticated;