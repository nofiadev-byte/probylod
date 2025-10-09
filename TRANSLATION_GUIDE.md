# Guide de Traduction - Translation Guide

## ✅ Fichiers déjà traduits / Files Already Translated

1. **Index.tsx** (Homepage) - ✅ Completed
2. **Register.tsx** (Registration page) - ✅ Completed
3. **AuthConfirmation.tsx** - ✅ Completed
4. **Dashboard.tsx** - ✅ Completed
5. **Login.tsx** - ✅ Completed
6. **Withdraw.tsx** - ✅ Completed (by agent)
7. **DocumentUpload.tsx** - ✅ Completed (by agent)

## 🔄 Fichiers partiellement traduits / Partially Translated

### TransferVerification.tsx
Status: ~70% translated, needs completion

**Remaining French text to translate:**
```javascript
Line 43: "Vérifier un transfert | Mon Espace" → "Track a Transfer | My Space"
Line 93-96: Status mapping already done ✅
Line 186: "Recherche du transfert en cours..." → "Searching for transfer..."
Line 261: "Progression du transfert" → "Transfer Progress"
Line 286: "En cours" → "In Progress"
Line 288: "Terminé" → "Completed"
Line 295-300: Progress messages need translation
Line 423-439: Document status labels
```

## 📝 Fichiers à traduire / Files To Translate

### 1. AdminDashboard.tsx
**Estimated French text:** High volume

**Key sections:**
- All toast messages
- Status labels
- UI labels and headings
- Table headers
- Button text
- Form labels
- Modal dialogs

### 2. TrackTransaction.tsx
**Estimated French text:** Medium volume

**Key sections:**
- Toast messages
- Status labels
- UI text
- Error messages

## 🔍 Dictionnaire de Traduction / Translation Dictionary

### Messages d'Erreur / Error Messages
```
"Erreur" → "Error"
"Erreur de connexion" → "Connection error"
"Erreur lors du chargement" → "Error loading"
"Erreur inattendue" → "Unexpected error"
"Champ obligatoire" → "Required field"
"Champs obligatoires manquants" → "Required fields missing"
```

### Messages de Succès / Success Messages
```
"Succès" → "Success"
"Connexion réussie" → "Login successful"
"Inscription réussie" → "Registration successful"
"Opération réussie" → "Operation successful"
```

### États de Chargement / Loading States
```
"Chargement..." → "Loading..."
"Chargement en cours" → "Loading in progress"
"Traitement..." → "Processing..."
"Veuillez patienter" → "Please wait"
```

### Statuts / Status
```
"En attente" → "Pending"
"En cours" → "In Progress"
"Terminé" → "Completed"
"Annulé" → "Cancelled"
"Rejeté" → "Rejected"
"Approuvé" → "Approved"
"Suspendu" → "Suspended"
```

### Formulaires / Forms
```
"Nom" → "Name"
"Prénom" → "First Name"
"Nom de famille" → "Last Name"
"Email" → "Email"
"Téléphone" → "Phone"
"Mot de passe" → "Password"
"Confirmer le mot de passe" → "Confirm Password"
"Code de suivi" → "Tracking Code"
"Montant" → "Amount"
"Description" → "Description"
"Date" → "Date"
"Pays" → "Country"
```

### Boutons / Buttons
```
"Se connecter" → "Sign in"
"Se déconnecter" → "Logout"
"S'inscrire" → "Sign up"
"Créer un compte" → "Create Account"
"Confirmer" → "Confirm"
"Annuler" → "Cancel"
"Envoyer" → "Send"
"Soumettre" → "Submit"
"Suivant" → "Next"
"Précédent" → "Previous"
"Retour" → "Back"
"Continuer" → "Continue"
"Valider" → "Validate"
"Vérifier" → "Verify"
```

### Navigation / Navigation
```
"Accueil" → "Home"
"Tableau de bord" → "Dashboard"
"Transactions" → "Transactions"
"Paramètres" → "Settings"
"Profil" → "Profile"
"Administration" → "Administration"
```

### Finance / Financial Terms
```
"Virement" → "Transfer"
"Retrait" → "Withdrawal"
"Dépôt" → "Deposit"
"Solde" → "Balance"
"Frais" → "Fees"
"Commission" → "Commission"
"Bénéficiaire" → "Beneficiary"
"Expéditeur" → "Sender"
"Destinataire" → "Recipient"
"IBAN" → "IBAN"
"BIC" → "BIC"
"Banque" → "Bank"
"Compte bancaire" → "Bank Account"
```

### Temps / Time
```
"Date d'inscription" → "Registration Date"
"Date de création" → "Creation Date"
"Dernière mise à jour" → "Last Updated"
"heure" → "hour"
"minute" → "minute"
"jour" → "day"
"semaine" → "week"
"mois" → "month"
"année" → "year"
```

### Messages Utilisateur / User Messages
```
"Bienvenue" → "Welcome"
"Bonjour" → "Hello"
"Merci" → "Thank you"
"Au revoir" → "Goodbye"
"Veuillez entrer" → "Please enter"
"Veuillez sélectionner" → "Please select"
"Êtes-vous sûr?" → "Are you sure?"
```

## 🛠️ Méthode de Traduction Rapide / Quick Translation Method

### Utiliser Find & Replace dans VS Code:
1. Ouvrir le fichier
2. Ctrl+H (ou Cmd+H sur Mac)
3. Copier les paires de traduction ci-dessus
4. Remplacer une par une ou utiliser "Replace All" avec précaution

### Utiliser Grep pour trouver les occurrences:
```bash
# Trouver tous les "Erreur"
grep -r "Erreur" src/pages/

# Trouver tous les "toast."
grep -r "toast\." src/pages/
```

## 📊 Progression / Progress

- ✅ Homepage: 100%
- ✅ Registration: 100%
- ✅ Login: 100%
- ✅ Dashboard: 100%
- ✅ Auth Confirmation: 100%
- ✅ Withdraw: 100%
- ✅ Document Upload: 100%
- 🔄 Transfer Verification: 70%
- ❌ Admin Dashboard: 0%
- ❌ Track Transaction: 0%

**Total Progress: ~70%**

## 🎯 Prochaines Étapes / Next Steps

1. Finir TransferVerification.tsx
2. Traduire AdminDashboard.tsx (fichier le plus volumineux)
3. Traduire TrackTransaction.tsx
4. Vérifier tous les composants dans `/components`
5. Test final de l'application

## 📝 Notes

- Toujours utiliser "Sign in" au lieu de "Log in" (cohérence)
- Utiliser "Tracking code" au lieu de "Transaction code" pour le suivi
- Format de date: 'en-GB' ou 'en-US' au lieu de 'fr-FR'
- Format de devise: 'en-US' pour EUR (€1,234.56)
