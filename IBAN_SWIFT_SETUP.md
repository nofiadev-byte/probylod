# IBAN & SWIFT Code Setup Guide

This guide explains how to set up the new IBAN and SWIFT code functionality in your Pocket Bank Studio application.

## Features Added

### 1. Automatic IBAN & SWIFT Generation
- **IBAN Format**: French IBAN (FR76 + 23 digits)
- **SWIFT Format**: LLOYDS bank code (LLOYDFR + 2 letters + 1 digit)
- Generated automatically when a new user registers

### 2. Login with IBAN
- Users can now login using either:
  - Their email address, OR
  - Their IBAN number
- The system automatically detects which one is being used

### 3. Banking Information Display
- New "Banking Information" section in Dashboard Settings tab
- Displays:
  - IBAN (formatted with spaces for readability)
  - SWIFT/BIC code
  - One-click copy functionality for both
  - Full personal information (name, email, phone, country)

## Installation Steps

### Step 1: Apply Database Migration

1. Open your Supabase Dashboard: https://supabase.com/dashboard
2. Navigate to your project: `znltfreshjckzhxixczy`
3. Go to **SQL Editor**
4. Click **New Query**
5. Copy the entire content of `add_iban_swift_functionality.sql`
6. Paste it into the SQL Editor
7. Click **Run** or press `Ctrl+Enter` (Windows/Linux) or `Cmd+Enter` (Mac)

### Step 2: Verify Migration

After running the migration, verify it worked:

```sql
-- Check if columns were added
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'profiles' AND column_name IN ('iban', 'swift_code');

-- Check existing profiles (should now have IBAN and SWIFT)
SELECT id, email, first_name, last_name, iban, swift_code
FROM public.profiles
LIMIT 5;
```

### Step 3: Deploy Frontend Changes

The frontend changes have already been made to:
- `src/pages/Login.tsx` - Now accepts email or IBAN
- `src/pages/Dashboard.tsx` - Displays banking information

No additional deployment steps needed if you're already deploying via Vercel/Netlify.

## Usage

### For New Users
1. Register a new account normally
2. IBAN and SWIFT codes are automatically generated
3. View them in Dashboard → Settings tab

### For Existing Users
- All existing users will automatically get IBAN and SWIFT codes after migration
- They can view them in Dashboard → Settings tab

### Login with IBAN
1. Go to the login page
2. In the "Email or IBAN" field, enter your IBAN
   - Example: `FR7612345678901234567890123`
   - Spaces are optional: `FR76 1234 5678 9012 3456 7890 123`
3. Enter your password
4. Click "Sign in"

## Technical Details

### Database Changes
- Added `iban` column to `profiles` table (TEXT, UNIQUE)
- Added `swift_code` column to `profiles` table (TEXT)
- Created index on `iban` for fast lookups
- Created function `generate_unique_iban()` to generate unique French IBANs
- Created function `generate_swift_code()` to generate LLOYDS SWIFT codes
- Created function `get_user_email_by_iban()` for authentication
- Updated `handle_new_user()` trigger to auto-generate IBAN/SWIFT

### Security
- IBAN is unique across all users
- IBAN lookup function has proper RLS permissions
- Only authenticated users can access the function
- IBAN generation ensures no duplicates

### Format Examples
- **IBAN**: `FR76 1234 5678 9012 3456 7890 123` (27 characters)
- **SWIFT**: `LLOYDFRAB5` (10 characters)

## Testing

### Test New User Registration
1. Register a new user account
2. Login with the email
3. Go to Dashboard → Settings
4. Verify IBAN and SWIFT are displayed
5. Click "Copy" buttons to test clipboard functionality

### Test IBAN Login
1. Copy your IBAN from the Dashboard
2. Logout
3. Try logging in with your IBAN instead of email
4. Should work successfully

### Test with Existing Users
1. Check an existing user profile in Supabase
2. Verify they now have IBAN and SWIFT codes
3. Login with their IBAN to confirm it works

## Troubleshooting

### Migration Fails
- Make sure you're connected to the correct Supabase project
- Check if you have the necessary permissions (Owner or Admin)
- Try running each section of the SQL file separately

### IBAN Login Not Working
- Verify the `get_user_email_by_iban` function exists:
  ```sql
  SELECT routine_name FROM information_schema.routines
  WHERE routine_name = 'get_user_email_by_iban';
  ```
- Check browser console for errors
- Verify the function has proper permissions

### IBAN/SWIFT Not Showing in Dashboard
- Clear browser cache and reload
- Check if the profile has the fields:
  ```sql
  SELECT iban, swift_code FROM profiles WHERE email = 'your-email@example.com';
  ```
- If NULL, run the backfill section of the migration again

## Support

For issues or questions:
1. Check the browser console for errors
2. Check Supabase logs in the Dashboard
3. Verify all migration steps completed successfully
4. Review this documentation carefully

---

**Version**: 1.0
**Last Updated**: November 10, 2025
