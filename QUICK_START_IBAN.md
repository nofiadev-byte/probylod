# 🚀 Quick Start - IBAN & SWIFT Setup

## ⚡ 3 Steps to Get Started

### Step 1: Apply Database Migration (5 minutes)

1. Open your Supabase Dashboard
   - URL: https://supabase.com/dashboard
   - Project: `znltfreshjckzhxixczy`

2. Go to **SQL Editor** (left sidebar)

3. Click **New Query**

4. Open the file `add_iban_swift_functionality.sql` in this project

5. Copy ALL the content and paste into the SQL Editor

6. Click **Run** (or press Cmd+Enter on Mac / Ctrl+Enter on Windows/Linux)

7. Wait for "Success. No rows returned" message

### Step 2: Verify It Worked (1 minute)

Run this query in the SQL Editor:

```sql
-- Check if columns exist
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'profiles'
  AND column_name IN ('iban', 'swift_code');
```

You should see 2 rows returned:
- `iban` | `text`
- `swift_code` | `text`

### Step 3: Test the Features (5 minutes)

#### Test 1: Check Existing Users Got IBAN/SWIFT
```sql
SELECT email, iban, swift_code
FROM profiles
LIMIT 5;
```

All users should now have an IBAN starting with `FR76` and a SWIFT starting with `LLOYDFR`.

#### Test 2: Try Login with IBAN
1. Go to your app: Login page
2. Copy your IBAN from the database query above
3. Use it in the login field instead of email
4. Enter your password
5. You should be able to log in successfully! ✅

#### Test 3: View Banking Info in Dashboard
1. Login to your account
2. Go to Dashboard
3. Click on **Settings** tab
4. You should see:
   - 💳 **Banking Information** card (blue highlighted)
   - Your IBAN (formatted with spaces)
   - Your SWIFT code
   - Copy buttons for both

## 🎉 Done!

Your app now has:
- ✅ Automatic IBAN generation for all new users
- ✅ Automatic SWIFT code generation
- ✅ Login with IBAN or email
- ✅ Beautiful banking information display

## 📋 What You Can Do Now

### As a User:
- Login with your IBAN instead of email
- Copy your IBAN to share with others
- Copy your SWIFT code for international transfers
- View all your banking details in one place

### As an Admin:
- All new registrations automatically get IBAN/SWIFT
- Existing users already have them (backfilled)
- Users can authenticate with IBAN for added flexibility

## 🐛 Troubleshooting

### "Function does not exist" error during login
- Make sure you ran the entire SQL script
- Check that `get_user_email_by_iban` function exists:
```sql
SELECT routine_name
FROM information_schema.routines
WHERE routine_name = 'get_user_email_by_iban';
```

### IBAN not showing in Dashboard
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check if your profile has IBAN:
```sql
SELECT iban, swift_code
FROM profiles
WHERE email = 'your-email@example.com';
```

### Login with IBAN not working
- Make sure you're using the correct IBAN (check database)
- Spaces in IBAN are optional and automatically removed
- Password must be correct (same as email login)

## 📖 Full Documentation

For detailed information, see:
- **IBAN_SWIFT_SETUP.md** - Complete setup guide
- **IBAN_SWIFT_CHANGES.md** - All technical changes
- **add_iban_swift_functionality.sql** - SQL script with comments

## 🎯 Example Values

### IBAN Format:
```
FR7612345678901234567890123
or with spaces:
FR76 1234 5678 9012 3456 7890 123
```

### SWIFT Format:
```
LLOYDFRAB5
LLOYDFRCD2
LLOYDFRMN7
```

---

**Need Help?** Check the full documentation or review the SQL script comments.

**Ready to Deploy?** Your changes are committed and ready to push!

```bash
git push origin main
```
