-- Script pour corriger l'accès à la table transactions
-- À exécuter dans Supabase SQL Editor

-- Vérifier que la table transactions existe et est accessible
-- Si la table n'existe pas, la créer
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  type public.transaction_type NOT NULL,
  amount DECIMAL(15,2) NOT NULL CHECK (amount > 0),
  status public.transaction_status DEFAULT 'pending',
  progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  
  -- Bank details for withdrawals/transfers
  bank_name TEXT,
  account_holder_name TEXT,
  iban TEXT,
  swift_code TEXT,
  
  description TEXT,
  admin_notes TEXT,
  tracking_code TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Créer les types enum s'ils n'existent pas
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'transaction_type') THEN
    CREATE TYPE public.transaction_type AS ENUM ('deposit', 'withdrawal', 'transfer');
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'transaction_status') THEN
    CREATE TYPE public.transaction_status AS ENUM ('pending', 'in_progress', 'completed', 'rejected', 'cancelled');
  END IF;
END $$;

-- Activer RLS sur la table transactions
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Supprimer les anciennes politiques si elles existent
DROP POLICY IF EXISTS "Users can view their own transactions" ON public.transactions;
DROP POLICY IF EXISTS "Users can create their own transactions" ON public.transactions;
DROP POLICY IF EXISTS "Admins can manage all transactions" ON public.transactions;

-- Créer les politiques RLS pour les transactions
CREATE POLICY "Users can view their own transactions"
  ON public.transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own transactions"
  ON public.transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own transactions"
  ON public.transactions FOR UPDATE
  USING (auth.uid() = user_id);

-- Politique pour les admins (si la fonction has_role existe)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'has_role') THEN
    EXECUTE 'CREATE POLICY "Admins can manage all transactions"
      ON public.transactions FOR ALL
      USING (public.has_role(auth.uid(), ''admin''))';
  END IF;
END $$;

-- Vérifier les permissions
GRANT ALL ON public.transactions TO authenticated;
GRANT USAGE ON SCHEMA public TO authenticated;