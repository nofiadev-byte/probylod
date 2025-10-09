# Guide des Métadonnées du Site

## 📍 Emplacement des Métadonnées

Toutes les métadonnées du site se trouvent dans le fichier : **`index.html`** (à la racine du projet)

## 🎯 Ce qui a été ajouté

### 1. **Favicon** (Icône du site)
```html
<!-- Lignes 8-9 -->
<link rel="icon" type="image/x-icon" href="/favicon.ico" />
<link rel="shortcut icon" type="image/x-icon" href="/favicon.ico" />
```
📁 Le fichier favicon se trouve dans : **`public/favicon.ico`**

### 2. **Titre de la page**
```html
<!-- Ligne 12 -->
<title>Lloyds Bank - Personal Banking, Business Banking & Mortgages</title>
```
✏️ C'est le titre qui apparaît dans l'onglet du navigateur

### 3. **Description**
```html
<!-- Ligne 14 -->
<meta name="description" content="Manage your finances with Lloyds Bank..." />
```
📝 Description affichée dans les résultats de recherche Google

### 4. **Mots-clés (Keywords)**
```html
<!-- Ligne 15 -->
<meta name="keywords" content="Lloyds Bank, personal banking, business banking..." />
```
🔍 Aide au référencement SEO

### 5. **Open Graph (Facebook/LinkedIn)**
```html
<!-- Lignes 23-28 -->
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />
```
📱 Métadonnées pour partage sur les réseaux sociaux

### 6. **Twitter Card**
```html
<!-- Lignes 31-34 -->
<meta name="twitter:card" content="..." />
<meta name="twitter:title" content="..." />
```
🐦 Métadonnées pour partage sur Twitter/X

### 7. **Couleur du thème**
```html
<!-- Ligne 37 -->
<meta name="theme-color" content="#006f3c" />
```
🎨 Couleur verte de Lloyds Bank (#006f3c)

## 🔧 Comment personnaliser

### Changer le titre
Modifiez la ligne 12 dans `index.html` :
```html
<title>Votre Nouveau Titre</title>
```

### Changer la description
Modifiez la ligne 14 dans `index.html` :
```html
<meta name="description" content="Votre nouvelle description ici" />
```

### Changer le favicon
1. Remplacez le fichier `public/favicon.ico` par votre nouveau favicon
2. Ou ajoutez un fichier PNG et modifiez les lignes 8-9 :
```html
<link rel="icon" type="image/png" href="/votre-favicon.png" />
```

### Changer l'image de partage social
1. Ajoutez votre image dans `public/` (ex: `og-image.png`)
2. Modifiez les lignes 27 et 34 :
```html
<meta property="og:image" content="/og-image.png" />
<meta name="twitter:image" content="/og-image.png" />
```

### Changer la couleur du thème
Modifiez la ligne 37 avec votre couleur en hexadécimal :
```html
<meta name="theme-color" content="#VOTRE_COULEUR" />
```

## 📊 Impact SEO

Ces métadonnées améliorent :
- ✅ Le référencement Google (SEO)
- ✅ L'apparence dans les résultats de recherche
- ✅ Le partage sur les réseaux sociaux
- ✅ L'expérience utilisateur mobile

## 🧪 Tester vos métadonnées

### Google Search Console
- Vérifiez comment Google voit votre site
- URL: https://search.google.com/search-console

### Facebook Debugger
- Testez l'aperçu de partage Facebook
- URL: https://developers.facebook.com/tools/debug/

### Twitter Card Validator
- Testez l'aperçu de partage Twitter
- URL: https://cards-dev.twitter.com/validator

## 📝 Exemple de personnalisation complète

```html
<!-- Votre propre banque -->
<title>Ma Banque - Services Bancaires Personnalisés</title>
<meta name="description" content="Découvrez nos services bancaires innovants..." />
<meta name="keywords" content="ma banque, services financiers, épargne" />
<meta property="og:title" content="Ma Banque - Services Bancaires" />
<meta property="og:description" content="Découvrez nos services..." />
<meta property="og:image" content="/mon-logo.png" />
<meta name="theme-color" content="#FF5733" />
```

## 🎨 Générer un favicon

Sites recommandés pour créer un favicon :
- https://favicon.io/
- https://realfavicongenerator.net/
- https://www.favicon-generator.org/

Formats recommandés :
- `.ico` (16x16, 32x32, 48x48)
- `.png` (192x192, 512x512 pour PWA)

## 📱 PWA (Progressive Web App)

Pour transformer votre site en PWA, ajoutez dans `public/` :
- `manifest.json` - Configuration de l'app
- `icon-192.png` - Icône 192x192
- `icon-512.png` - Icône 512x512

Puis ajoutez dans `index.html` :
```html
<link rel="manifest" href="/manifest.json" />
<link rel="apple-touch-icon" href="/icon-192.png" />
```
