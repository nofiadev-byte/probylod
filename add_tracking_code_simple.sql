-- Script simple pour ajouter la colonne tracking_code
-- À exécuter dans Supabase SQL Editor

-- Ajouter la colonne tracking_code si elle n'existe pas
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'transactions' 
        AND column_name = 'tracking_code'
        AND table_schema = 'public'
    ) THEN
        ALTER TABLE public.transactions ADD COLUMN tracking_code TEXT;
        RAISE NOTICE 'Colonne tracking_code ajoutée avec succès';
    ELSE
        RAISE NOTICE 'La colonne tracking_code existe déjà';
    END IF;
END $$;