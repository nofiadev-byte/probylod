-- Script de debug pour les transactions
-- À exécuter dans Supabase SQL Editor pour diagnostiquer le problème

-- 1. Vérifier si la table existe
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'transactions' AND table_schema = 'public'
ORDER BY ordinal_position;

-- 2. Vérifier les types enum
SELECT typname, typelem, typtype 
FROM pg_type 
WHERE typname IN ('transaction_type', 'transaction_status');

-- 3. Vérifier les politiques RLS
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'transactions';

-- 4. Vérifier les permissions
SELECT grantee, table_name, privilege_type 
FROM information_schema.table_privileges 
WHERE table_name = 'transactions';

-- 5. Test d'insertion simple (à adapter avec un vrai user_id)
-- Remplacez 'YOUR_USER_ID' par votre vrai UUID d'utilisateur
/*
INSERT INTO public.transactions (
  user_id, 
  type, 
  amount, 
  status, 
  description, 
  bank_name
) VALUES (
  'YOUR_USER_ID',  -- Remplacez par votre UUID
  'withdrawal', 
  100.00, 
  'pending', 
  'Test transaction', 
  'Test Bank'
);
*/