-- Script pour configurer le stockage de documents dans Supabase
-- À exécuter dans Supabase SQL Editor

-- Créer le bucket de stockage pour les documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'transaction-documents',
  'transaction-documents',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
) ON CONFLICT (id) DO NOTHING;

-- Créer les politiques de stockage pour les documents
-- Politique pour permettre aux utilisateurs authentifiés d'uploader
CREATE POLICY "Authenticated users can upload documents" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'transaction-documents'
    AND auth.role() = 'authenticated'
  );

-- Politique pour permettre aux utilisateurs authentifiés de voir les documents
CREATE POLICY "Authenticated users can view documents" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'transaction-documents'
    AND auth.role() = 'authenticated'
  );

-- Politique pour permettre aux utilisateurs de supprimer leurs documents
CREATE POLICY "Users can delete their own documents" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'transaction-documents'
    AND auth.role() = 'authenticated'
  );

-- Mettre à jour les politiques RLS pour transaction_documents
-- Ajouter politique pour les admins
CREATE POLICY "Admins can manage all document records" ON public.transaction_documents
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() 
      AND role = 'admin'
    )
  );