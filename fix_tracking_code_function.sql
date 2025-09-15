-- Script pour corriger la fonction de génération de code de suivi
-- À exécuter dans Supabase SQL Editor

-- Supprimer l'ancienne fonction si elle existe
DROP FUNCTION IF EXISTS generate_tracking_code();
DROP FUNCTION IF EXISTS generate_random_string(integer);

-- Créer une fonction pour générer des chaînes aléatoures
CREATE OR REPLACE FUNCTION generate_random_string(length integer)
RETURNS text AS $$
DECLARE
    chars text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    result text := '';
    i integer := 0;
BEGIN
    FOR i IN 1..length LOOP
        result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
    END LOOP;
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Créer la fonction de génération de code de suivi
CREATE OR REPLACE FUNCTION generate_tracking_code()
RETURNS text AS $$
DECLARE
    new_tracking_code text;
    exists_check integer;
BEGIN
    LOOP
        -- Générer un code au format PB-XXXXXX (PB pour Pocket Bank)
        new_tracking_code := 'PB-' || generate_random_string(6);
        
        -- Vérifier si le code existe déjà
        SELECT COUNT(*) INTO exists_check 
        FROM transactions 
        WHERE transactions.tracking_code = new_tracking_code;
        
        -- Si le code n'existe pas, on peut l'utiliser
        IF exists_check = 0 THEN
            EXIT;
        END IF;
    END LOOP;
    
    RETURN new_tracking_code;
END;
$$ LANGUAGE plpgsql;

-- Supprimer l'ancien trigger s'il existe
DROP TRIGGER IF EXISTS set_tracking_code ON transactions;

-- Créer le trigger pour auto-générer le code de suivi
CREATE OR REPLACE FUNCTION set_tracking_code()
RETURNS trigger AS $$
BEGIN
    IF NEW.tracking_code IS NULL THEN
        NEW.tracking_code := generate_tracking_code();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger
CREATE TRIGGER set_tracking_code
    BEFORE INSERT ON transactions
    FOR EACH ROW
    EXECUTE FUNCTION set_tracking_code();