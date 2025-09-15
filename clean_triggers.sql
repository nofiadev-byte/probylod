-- Script pour nettoyer les triggers en conflit
-- À exécuter dans Supabase SQL Editor

-- Supprimer TOUS les triggers existants sur la table transactions
DROP TRIGGER IF EXISTS auto_tracking_code ON public.transactions;
DROP TRIGGER IF EXISTS set_tracking_code ON public.transactions;
DROP TRIGGER IF EXISTS on_transaction_created ON public.transactions;
DROP TRIGGER IF EXISTS update_transactions_updated_at ON public.transactions;

-- Supprimer les anciennes fonctions
DROP FUNCTION IF EXISTS set_tracking_code();
DROP FUNCTION IF EXISTS generate_tracking_code();
DROP FUNCTION IF EXISTS generate_random_string(integer);

-- Créer une nouvelle fonction simple pour générer des codes de suivi
CREATE OR REPLACE FUNCTION generate_simple_tracking_code()
RETURNS text AS $$
BEGIN
    RETURN 'PB-' || UPPER(SUBSTRING(MD5(RANDOM()::text) FROM 1 FOR 6));
END;
$$ LANGUAGE plpgsql;

-- Créer une fonction trigger simple
CREATE OR REPLACE FUNCTION auto_set_tracking_code()
RETURNS trigger AS $$
BEGIN
    -- Générer un code de suivi seulement si il n'y en a pas
    IF NEW.tracking_code IS NULL OR NEW.tracking_code = '' THEN
        NEW.tracking_code := generate_simple_tracking_code();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer UN SEUL trigger pour le tracking code
CREATE TRIGGER generate_tracking_code_trigger
    BEFORE INSERT ON public.transactions
    FOR EACH ROW
    EXECUTE FUNCTION auto_set_tracking_code();

-- Recréer le trigger pour updated_at si nécessaire
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_transactions_updated_at
    BEFORE UPDATE ON public.transactions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();