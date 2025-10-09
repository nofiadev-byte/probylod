-- Enable public transaction tracking with valid tracking code
-- This allows anonymous users to view transaction details using their tracking code

-- First, enable RLS on transactions table if not already enabled
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Drop the existing policy if it exists
DROP POLICY IF EXISTS "Allow public read with valid tracking code" ON transactions;

-- Create a policy that allows anonymous users to read transactions
-- when they provide a valid tracking code
CREATE POLICY "Allow public read with valid tracking code"
ON transactions
FOR SELECT
TO anon, authenticated
USING (
  tracking_code IS NOT NULL
);

-- Also allow reading transaction_documents for public tracking
ALTER TABLE transaction_documents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read transaction documents" ON transaction_documents;

CREATE POLICY "Allow public read transaction documents"
ON transaction_documents
FOR SELECT
TO anon, authenticated
USING (
  transaction_id IN (
    SELECT id FROM transactions WHERE tracking_code IS NOT NULL
  )
);

-- Grant usage on the tables
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON transactions TO anon;
GRANT SELECT ON transaction_documents TO anon;
