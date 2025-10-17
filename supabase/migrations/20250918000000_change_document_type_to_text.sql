-- Change document_type from ENUM to TEXT to allow free-form document requests
-- This allows admins to request any type of document, not just predefined types

-- First, alter the column to TEXT
ALTER TABLE public.transaction_documents
ALTER COLUMN document_type TYPE TEXT USING document_type::text;

-- The document_type ENUM can stay in the database for backward compatibility
-- but it won't be used by the transaction_documents table anymore
