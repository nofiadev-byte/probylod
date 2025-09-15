# Déploiement Pocket Bank Studio sur Vercel

## Repository GitHub
🔗 **Repository**: `https://github.com/nofiadev-byte/lloysser`

## Prérequis
- Compte Vercel
- Accès au repository GitHub `nofiadev-byte/lloysser`
- Projet Supabase configuré
- Variables d'environnement configurées

## Variables d'environnement à configurer sur Vercel

Dans les paramètres de votre projet Vercel, ajoutez ces variables d'environnement :

```
VITE_SUPABASE_URL=https://znltfreshjckzhxixczy.supabase.co
VITE_SUPABASE_ANON_KEY=votre_clé_anon_supabase_ici
```

## Étapes de déploiement

1. **Connecter le repository à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "New Project"
   - Connectez votre compte GitHub si nécessaire
   - Importez le repository `nofiadev-byte/lloysser`

2. **Configuration automatique**
   - Vercel détecte automatiquement que c'est un projet Vite
   - Framework: `Vite` (détecté automatiquement)
   - Build Command: `npm run build` (défini dans vercel.json)
   - Output Directory: `dist` (défini dans vercel.json)

3. **Variables d'environnement**
   - Dans les paramètres du projet > Environment Variables
   - Ajoutez les variables listées ci-dessus
   - ⚠️ **Important**: Utilisez la vraie clé Supabase, pas celle en exemple

4. **Déploiement**
   - Cliquez sur "Deploy"
   - Le déploiement se lance automatiquement
   - L'URL de production sera disponible après le build (~2-5 minutes)

## Configuration Supabase pour la production

Assurez-vous que votre projet Supabase est configuré avec :
- Les bonnes politiques RLS (Row Level Security)
- L'URL de votre site Vercel dans les paramètres d'authentification
- Les migrations de base de données appliquées

## Commandes utiles

```bash
# Test de build local
npm run build

# Preview local du build de production
npm run preview

# Développement local
npm run dev
```

## Optimisations incluses

- ✅ Chunking optimisé des bundles
- ✅ Variables d'environnement sécurisées
- ✅ Headers de sécurité configurés
- ✅ Routing SPA configuré
- ✅ Configuration TypeScript

## Notes importantes

⚠️ **Sécurité** : Les clés Supabase sont maintenant gérées via des variables d'environnement.
⚠️ **Migrations** : Assurez-vous que toutes les migrations Supabase sont appliquées avant le déploiement.