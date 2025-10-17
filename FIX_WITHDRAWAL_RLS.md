# Fix Withdrawal Transaction RLS Policy

## Problem
Withdrawals are not being saved to the database because of a circular reference in the RLS (Row Level Security) policy for transaction insertion.

## Root Cause
The policy `"Users can create their own transactions"` was using this check:
```sql
WITH CHECK (
  auth.uid() IN (
    SELECT id FROM public.profiles WHERE id = user_id
  )
)
```

This creates a circular reference that prevents INSERT operations from working properly.

## Solution
Run the following SQL in your Supabase SQL Editor:

```sql
-- Fix RLS policy for transaction insertion
DROP POLICY IF EXISTS "Users can create their own transactions" ON public.transactions;

CREATE POLICY "Users can create their own transactions"
  ON public.transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

## How to Apply

### Option 1: Via Supabase Dashboard (Recommended)
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Create a new query
4. Copy and paste the SQL code above
5. Click **Run**

### Option 2: Via Migration (If you have Supabase CLI)
The migration file has been created at:
`supabase/migrations/20250917000000_fix_transaction_insert_policy.sql`

Run:
```bash
supabase db push
```

## Verification
After applying the fix, try creating a withdrawal. It should now be saved successfully to the database.

## Technical Details
The new policy simply checks that the authenticated user's ID matches the `user_id` field being inserted, which is the correct and secure way to ensure users can only create transactions for themselves.
