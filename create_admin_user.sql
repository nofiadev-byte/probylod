-- Script pour créer un utilisateur administrateur
-- À exécuter dans Supabase SQL Editor après avoir créé un compte via l'interface

-- 1. D'abord, créez un compte normalement via /register avec ces informations :
--    Email: admin@bankapp.com
--    Mot de passe: AdminBank2024!
--    (Complétez le processus d'inscription normalement)

-- 2. Ensuite, exécutez ce script en remplaçant 'EMAIL_DU_COMPTE_ADMIN' 
--    par l'email du compte que vous venez de créer

-- Mettre à jour le profil pour marquer comme admin
UPDATE public.profiles 
SET status = 'approved',
    first_name = 'Administrateur',
    last_name = 'Système',
    balance = 0
WHERE email = 'admin@bankapp.com';

-- Ajouter le rôle administrateur
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users 
WHERE email = 'admin@bankapp.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Vérifier que l'admin a bien été créé
SELECT 
  u.email,
  p.first_name,
  p.last_name,
  p.status,
  ur.role
FROM auth.users u
JOIN public.profiles p ON u.id = p.id
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@bankapp.com';