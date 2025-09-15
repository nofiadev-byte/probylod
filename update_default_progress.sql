-- Script pour mettre à jour la progression par défaut à 15%
-- À exécuter dans Supabase SQL Editor

-- Modifier la colonne progress_percentage pour avoir 15% par défaut
ALTER TABLE public.transactions 
ALTER COLUMN progress_percentage SET DEFAULT 15;

-- Mettre à jour les transactions existantes qui sont à 0% pour les passer à 15%
UPDATE public.transactions 
SET progress_percentage = 15 
WHERE progress_percentage = 0 AND status IN ('pending', 'in_progress');

-- Vérification
SELECT tracking_code, progress_percentage, status, created_at 
FROM public.transactions 
ORDER BY created_at DESC 
LIMIT 10;