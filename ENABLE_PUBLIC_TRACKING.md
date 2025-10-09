# Enable Public Transaction Tracking

This document explains how to enable public transaction tracking for non-authenticated users.

## Problem

Currently, users cannot track their transactions from the homepage without being logged in because Supabase Row Level Security (RLS) policies block anonymous access to the `transactions` table.

## Solution

We need to create RLS policies that allow anonymous users to read transaction data when they provide a valid tracking code.

## Steps to Enable

### Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Go to **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste the contents of `enable_public_tracking.sql`
6. Click **Run** to execute the SQL

### Option 2: Using Supabase CLI

If you have Supabase CLI installed:

```bash
supabase db push enable_public_tracking.sql
```

## What This Does

The SQL script:

1. **Enables RLS** on the `transactions` and `transaction_documents` tables
2. **Creates a policy** that allows anonymous users (`anon`) to read transactions with valid tracking codes
3. **Grants SELECT permissions** to anonymous users on both tables
4. **Allows reading transaction documents** associated with trackable transactions

## Security Considerations

✅ **Safe**: Anonymous users can ONLY:
- Read transaction data (SELECT only)
- Access transactions that have a tracking code
- View associated documents for these transactions

❌ **Protected**: Anonymous users CANNOT:
- Create, update, or delete transactions
- Access transactions without a tracking code
- Modify any data

## Testing

After applying the SQL:

1. Log out of your account (or use incognito mode)
2. Go to the homepage
3. Enter a valid tracking code in the "Track your transfer" section
4. Click "Track now"
5. You should now see the transaction details without logging in

## Verification

To verify the policy is working:

```sql
-- Check if the policy exists
SELECT * FROM pg_policies WHERE tablename = 'transactions';

-- Test as anonymous user
SET ROLE anon;
SELECT * FROM transactions WHERE tracking_code = 'TM-12345678';
RESET ROLE;
```

## Rollback

If you need to remove public tracking:

```sql
-- Remove the policies
DROP POLICY IF EXISTS "Allow public read with valid tracking code" ON transactions;
DROP POLICY IF EXISTS "Allow public read transaction documents" ON transaction_documents;

-- Revoke permissions
REVOKE SELECT ON transactions FROM anon;
REVOKE SELECT ON transaction_documents FROM anon;
```
