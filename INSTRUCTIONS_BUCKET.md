# Instructions pour créer le Bucket Storage

## Option 1: Via SQL (Recommandé)
Exécutez le script `setup_bucket_final.sql` dans Supabase SQL Editor.

## Option 2: Via l'Interface Supabase (Si SQL ne fonctionne pas)

### Étapes:
1. **Aller dans Supabase Dashboard**
2. **Storage > Buckets**
3. **Créer un nouveau bucket**:
   - Name: `transaction-documents`
   - Public: ✅ Coché
   - File size limit: `5242880` (5MB)
   - Allowed MIME types: 
     ```
     image/jpeg
     image/jpg  
     image/png
     application/pdf
     ```

### Politiques RLS:
4. **Storage > Policies**
5. **Créer ces 3 politiques pour le bucket `transaction-documents`**:

**Politique 1 - Upload:**
```sql
CREATE POLICY "Enable insert for authenticated users" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'transaction-documents' 
  AND auth.role() = 'authenticated'
);
```

**Politique 2 - Read:**
```sql
CREATE POLICY "Enable read for authenticated users" ON storage.objects
FOR SELECT USING (
  bucket_id = 'transaction-documents'
  AND auth.role() = 'authenticated'
);
```

**Politique 3 - Delete:**
```sql
CREATE POLICY "Enable delete for authenticated users" ON storage.objects
FOR DELETE USING (
  bucket_id = 'transaction-documents'
  AND auth.role() = 'authenticated'
);
```

## Vérification
Une fois configuré, testez l'upload - vous devriez voir dans les logs:
- ✅ `Uploading file to storage: [user-id]/[document]_[timestamp].[ext]`
- ✅ `Upload successful: {path: "...", id: "...", fullPath: "..."}`
- ✅ `Public URL: https://[project].supabase.co/storage/v1/object/public/transaction-documents/...`