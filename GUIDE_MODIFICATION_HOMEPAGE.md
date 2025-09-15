# 📝 Guide de Modification - Page d'Accueil

## 🎯 Fichier à modifier
`/src/pages/Index.tsx`

---

## 🖼️ **1. Images - Section d'import (lignes 31-39)**

### Comment changer les images :
1. Placez vos nouvelles images dans le dossier `/src/assets/`
2. Modifiez les imports selon vos besoins :

```tsx
// Import des images - Changez les chemins vers vos nouvelles images
import heroHomeDog from "@/assets/banking-hero.jpg";          // 👈 Image hero principale
import mobileAppMockup from "@/assets/mobile-app-mockup.png";  // 👈 Mockup téléphone  
import mortgageCouple from "@/assets/mortgage-couple.jpg";     // 👈 Carte Mortgages
import savingsPiggy from "@/assets/savings-piggy.jpg";        // 👈 Carte Savings
import seniorBanking from "@/assets/senior-banking.jpg";      // 👈 Carte Silver accounts
import happyWomanGreen from "@/assets/happy-woman-green.jpg"; // 👈 Section mortgage deal
import customerSupportRep from "@/assets/customer-support-rep.jpg"; // 👈 Support client
import dogGarden from "@/assets/dog-garden.jpg";             // 👈 Section business
```

### Pour ajouter une nouvelle image :
```tsx
// 1. Ajoutez l'import en haut du fichier
import maNouvellImage from "@/assets/ma-nouvelle-image.jpg";

// 2. Utilisez-la dans le code
<img src={maNouvellImage} alt="Description de l'image" />
```

---

## 🏠 **2. Section Hero (lignes 47-73)**

### Image de fond :
```tsx
// Ligne 51 - Changez heroHomeDog par votre image
backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroHomeDog})`
```

### Titre principal :
```tsx
// Lignes 57-60 - AVANT
<h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
  Your first home is closer than 
  <span className="block text-white"> you think</span>
</h1>

// APRÈS - Exemple
<h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
  Votre banque digitale 
  <span className="block text-white"> nouvelle génération</span>
</h1>
```

### Sous-titre :
```tsx
// Lignes 62-64 - AVANT
<p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-90">
  Just a 5% deposit needed. Lending is subject to status.
</p>

// APRÈS - Exemple  
<p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-90">
  Des services bancaires modernes et sécurisés pour tous.
</p>
```

### Bouton principal :
```tsx
// Lignes 67-70 - AVANT
<Link to="/mortgages">
  First time buyer mortgages
  <ArrowRight className="ml-2 h-5 w-5" />
</Link>

// APRÈS - Exemple
<Link to="/register">
  Ouvrir un compte
  <ArrowRight className="ml-2 h-5 w-5" />
</Link>
```

---

## 📱 **3. Navigation en bas du Hero (lignes 75-112)**

### Modifier les liens de navigation :
```tsx
// Calculator - Lignes 80-85
<Link to="/calculator">
  <Calculator className="w-4 h-4 sm:w-5 sm:h-5" />
  <span className="hidden sm:inline">Calculateur de Prêt</span>
  <span className="sm:hidden">Calculateur</span>
</Link>

// Help - Lignes 88-93
<Link to="/help">
  <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
  <span className="hidden sm:inline">Aide et Support</span>
  <span className="sm:hidden">Aide</span>
</Link>

// Security - Lignes 96-101
<Link to="/security">
  <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
  <span className="hidden sm:inline">Sécurité et Protection</span>
  <span className="sm:hidden">Sécurité</span>
</Link>

// Login - Lignes 104-107
<Link to="/login">
  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
  <span>Se connecter</span>
</Link>
```

---

## 📱 **4. Section "Your bank in your pocket" (lignes 115-178)**

### Titre de section :
```tsx
// Lignes 119-125 - AVANT
<h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight">
  Your bank in your 
  <span className="text-gradient-primary"> pocket</span>
</h2>
<p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
  Join the 10 million customers who already use our highly rated app.
</p>

// APRÈS - Exemple
<h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight">
  Votre banque dans votre 
  <span className="text-gradient-primary"> smartphone</span>
</h2>
<p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
  Rejoignez nos 2 millions d'utilisateurs satisfaits.
</p>
```

### Features avec icônes :
```tsx
// Feature 1 - Lignes 133-135
<h4 className="font-semibold text-gray-900 font-display text-sm sm:text-base">Quotidien</h4>
<p className="text-gray-600 text-sm sm:text-base">Gérez vos finances au quotidien avec nos outils</p>

// Feature 2 - Lignes 143-145  
<h4 className="font-semibold text-gray-900 font-display text-sm sm:text-base">Épargne</h4>
<p className="text-gray-600 text-sm sm:text-base">Construisez votre avenir financier</p>

// Feature 3 - Lignes 153-154
<h4 className="font-semibold text-gray-900 font-display text-sm sm:text-base">Crédit</h4>
<p className="text-gray-600 text-sm sm:text-base">Vérifiez votre score et vos options de crédit</p>
```

### Image mockup :
```tsx
// Lignes 169-174 - Changez mobileAppMockup
<img 
  src={mobileAppMockup}  // 👈 Changez cette variable
  alt="Interface de l'application bancaire mobile" 
  className="w-full max-w-xs sm:max-w-md mx-auto hover-glow"
/>
```

---

## 🏦 **5. Section "Our Products" (lignes 181-252)**

### Titre de section :
```tsx
// Lignes 186-189
<h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white text-center">
  Nos Services  // 👈 Changez "Our Products"
</h2>
```

### Carte 1 - Mortgages :
```tsx
// Image - Lignes 195-199
<img 
  src={mortgageCouple}  // 👈 Changez cette variable
  alt="Couple planning mortgage" 
  className="w-full h-full object-cover"
/>

// Contenu - Lignes 202-208
<h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">
  Prêts Immobiliers  // 👈 Changez "Mortgages"
</h3>
<p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 flex-1 leading-relaxed">
  Trouvez le prêt immobilier qui correspond à vos besoins.  // 👈 Nouveau texte
</p>
<Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50 text-sm sm:text-base">
  Découvrir nos offres  // 👈 Changez "Find your mortgage deals"
</Button>
```

### Carte 2 - Savings :
```tsx
// Image - Lignes 214-218
<img 
  src={savingsPiggy}  // 👈 Changez cette variable
  alt="Concept d'épargne" 
/>

// Contenu - Lignes 221-227
<h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">
  Épargne  // 👈 Changez "Savings"
</h3>
<p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 flex-1 leading-relaxed">
  Quels que soient vos objectifs d'épargne, nos comptes vous aident.  // 👈 Nouveau texte
</p>
<Button variant="outline">
  Nos produits d'épargne  // 👈 Changez "View our savings products"
</Button>
```

### Carte 3 - Silver Accounts :
```tsx
// Image - Lignes 232-236
<img 
  src={seniorBanking}  // 👈 Changez cette variable
  alt="Services bancaires premium" 
/>

// Contenu - Lignes 240-246
<h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">
  Comptes Premium  // 👈 Changez "Silver accounts"
</h3>
<p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 flex-1 leading-relaxed">
  Notre compte avec assurances incluses pour 11,50€/mois.  // 👈 Nouveau texte
</p>
<Button variant="outline">
  Explorer Premium  // 👈 Changez "Explore our Silver accounts"
</Button>
```

---

## 💰 **6. Section "Trust us with your next mortgage deal" (lignes 255-283)**

```tsx
// Titre - Lignes 261-264
<h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
  Faites-nous confiance pour vos projets  // 👈 Nouveau titre
</h2>

// Bouton - Lignes 266-269
<Button asChild size="lg" className="bg-black text-white hover:bg-gray-800 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold">
  <Link to="/contact">
    Nous contacter  // 👈 Changez "Remortgage to us"
  </Link>
</Button>

// Image - Lignes 272-277
<img 
  src={happyWomanGreen}  // 👈 Changez cette variable
  alt="Femme souriante en pull vert" 
  className="w-full h-full object-cover"
/>
```

---

## 📞 **7. Section Customer Support (lignes 286-351)**

### Titre principal :
```tsx
// Ligne 289
<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
  Support Client  // 👈 Changez "Customer Support"
</h2>
```

### Section téléphone :
```tsx
// Lignes 296-311
<h3 className="text-xl sm:text-2xl font-bold">Contactez-nous</h3>  // 👈 "Chat by phone"
<p className="text-base sm:text-lg mb-4 sm:mb-6 opacity-90">
  Contactez notre équipe pour toute question.  // 👈 Nouveau texte
</p>
<div className="space-y-2 sm:space-y-3">
  <div className="flex flex-col sm:flex-row sm:items-center">
    <span className="font-semibold sm:mr-2">Service Personnel:</span>
    <span>+44 7853 753 349</span>  // 👈 Votre numéro
  </div>
  <div className="flex flex-col sm:flex-row sm:items-center">
    <span className="font-semibold sm:mr-2">Service Entreprise:</span>
    <span>+44 7853 753 350</span>  // 👈 Votre numéro
  </div>
</div>
```

### Image support :
```tsx
// Lignes 314-318
<img 
  src={customerSupportRep}  // 👈 Changez cette variable
  alt="Représentant du service client" 
  className="w-full rounded-2xl"
/>
```

---

## 📊 **8. Section Quality Awards (lignes 354-427)**

### Titre et description :
```tsx
// Lignes 358-363
<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
  Résultats de qualité de service  // 👈 Changez le titre
</h2>
<p className="text-lg sm:text-xl text-gray-600">
  Reconnu pour notre engagement envers l'excellence  // 👈 Changez la description
</p>
```

### Barres de progression :
```tsx
// Exemples - Lignes 369-375, 378-384, etc.
<span className="text-sm sm:text-base lg:text-lg font-semibold">
  Comptes courants particuliers  // 👈 "Personal current accounts"
</span>
<span className="text-sm sm:text-base lg:text-lg font-bold text-primary">85%</span>

<span className="text-sm sm:text-base lg:text-lg font-semibold">
  Épargne particuliers  // 👈 "Personal savings" 
</span>
<span className="text-sm sm:text-base lg:text-lg font-bold text-primary">82%</span>
```

---

## 🏢 **9. Section Business (lignes 553-595)**

```tsx
// Titre - Lignes 557-560
<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
  Nous accompagnons votre entreprise  // 👈 "We're here to help your business grow"
</h2>

// Description - Lignes 560-562
<p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8">
  De la création au développement, nous avons l'expertise pour vous aider.
</p>

// Liste des services - Lignes 567-577
<span className="text-sm sm:text-base">Comptes courants professionnels</span>  // 👈 "Business current accounts"
<span className="text-sm sm:text-base">Prêts et découverts professionnels</span>  // 👈 "Business loans and overdrafts" 
<span className="text-sm sm:text-base">Prêts immobiliers commerciaux</span>  // 👈 "Commercial mortgages"

// Bouton - Lignes 580-583
<Link to="/business">
  Découvrir nos services pro  // 👈 "Explore business banking"
</Link>

// Image - Lignes 587-591
<img 
  src={dogGarden}  // 👈 Changez cette variable
  alt="Image métier" 
  className="w-full rounded-2xl"
/>
```

---

## 💻 **10. Section Online Banking (lignes 598-648)**

### Titre :
```tsx
// Ligne 601
<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
  Services en ligne  // 👈 "Banking online"
</h2>
```

### Carte Application Mobile :
```tsx
// Lignes 606-623
<h3 className="text-xl sm:text-2xl font-bold mb-4">Application Mobile</h3>  // 👈 "Mobile Banking app"
<li><span className="text-sm sm:text-base">Gérez vos comptes en déplacement</span></li>  // 👈 "Manage your accounts on the go"
<li><span className="text-sm sm:text-base">Effectuez paiements et virements</span></li>  // 👈 "Make payments and transfers"
<li><span className="text-sm sm:text-base">Définissez vos objectifs d'épargne</span></li>  // 👈 "Set up savings goals"
<Button variant="secondary">
  Télécharger l'app  // 👈 "Download the app"
</Button>
```

### Carte Online Banking :
```tsx
// Lignes 627-644
<h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">Banque en Ligne</h3>  // 👈 "Online Banking"
<li><span className="text-sm sm:text-base">Accès 24h/24 à vos comptes</span></li>  // 👈 "24/7 access to your accounts"
<li><span className="text-sm sm:text-base">Payez vos factures et gérez vos prélèvements</span></li>  // 👈 "Pay bills and manage standing orders"
<li><span className="text-sm sm:text-base">Consultez relevés et transactions</span></li>  // 👈 "View statements and transactions"
<Button>
  Accéder à la Banque en Ligne  // 👈 "Access Online Banking"
</Button>
```

---

## 📋 **11. Footer (lignes 651-694)**

### Sections du footer :
```tsx
// Section Personal - Lignes 656-663
<h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Particuliers</h3>  // 👈 "Personal"
<li><Link to="/current-accounts">Comptes courants</Link></li>  // 👈 "Current accounts"
<li><Link to="/savings">Épargne</Link></li>  // 👈 "Savings"
<li><Link to="/mortgages">Prêts immobiliers</Link></li>  // 👈 "Mortgages"
<li><Link to="/loans">Crédits</Link></li>  // 👈 "Loans"

// Section Business - Lignes 665-671  
<h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Entreprises</h3>  // 👈 "Business"
<li><Link to="/business-accounts">Comptes professionnels</Link></li>  // 👈 "Business accounts"
<li><Link to="/business-loans">Prêts professionnels</Link></li>  // 👈 "Business loans"

// Section Support - Lignes 673-679
<h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Support</h3>  // 👈 "Support"
<li><Link to="/help">Aide & support</Link></li>  // 👈 "Help & support"
<li><Link to="/contact">Nous contacter</Link></li>  // 👈 "Contact us"
<li><Link to="/security">Sécurité</Link></li>  // 👈 "Security"

// Section About - Lignes 681-687
<h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">À propos</h3>  // 👈 "About"
<li><Link to="/about">À propos de nous</Link></li>  // 👈 "About us"
<li><Link to="/careers">Carrières</Link></li>  // 👈 "Careers"
<li><Link to="/news">Actualités</Link></li>  // 👈 "News"
```

### Copyright :
```tsx
// Ligne 691
<p className="text-xs sm:text-sm">&copy; 2024 Votre Banque. Tous droits réservés.</p>  // 👈 Changez "Lloyds Banking Group"
```

---

## 🎨 **Conseils supplémentaires**

### Formats d'images recommandés :
- **Hero** : 1920x1080px (format paysage)
- **Mockup mobile** : 400x800px (format portrait)  
- **Cartes produits** : 600x400px (format paysage)
- **Photos personnes** : 800x600px minimum

### Classes CSS importantes :
- `text-gradient-primary` : Effet gradient sur le texte
- `hover-glow` : Effet de lueur au survol
- `slide-in-up` : Animation d'apparition
- `fade-in-scale` : Animation de fondu
- Responsive : `sm:`, `md:`, `lg:`, `xl:` pour différentes tailles d'écran

### Couleurs utilisées :
- `text-primary` : Couleur principale de la marque
- `text-gray-900` : Texte sombre
- `text-gray-600` : Texte secondaire  
- `bg-primary` : Arrière-plan principal
- `border-primary` : Bordures principales

---

## ⚠️ **Important**
- Sauvegardez toujours vos modifications
- Testez sur différentes tailles d'écran
- Optimisez la taille de vos images (< 1MB recommandé)
- Utilisez des formats web (JPG, PNG, WebP)