# Analytique NEXO

Tableau de bord administrateur du serveur NEXO, fait pour le téléphone.

- Statistiques : requêtes par jour, par mois, par heure, nouveaux comptes, niveaux de réflexion
- Système : RAM partagée du Jetson (limite des IA 6,5 Go), processeur, GPU, températures
- En direct : comptes créés ou supprimés, signalements, vues des nouveautés, chats de ban, bans, incidents
- Comptes : liste, recherche, détail, avertir, bannir, supprimer
- Gestion : signalements, bans et chat de ban, annonces et leurs vues, état des IA, prompts système,
  maintenance, sécurité

## Mise en ligne (GitHub Pages)

Settings → Pages → Source : « Deploy from a branch » → Branch : `main` / `(root)` → Save.
Le site sera à l'adresse https://loubax250x-code.github.io/Analytique/ (GitHub Pages gratuit demande un dépôt public).

## Première connexion

1. Adresse du serveur : `https://api.nexoagi.fr`
2. Jeton administrateur : sur le Jetson, `sudo cat /opt/nexo/server/data/ADMIN_TOKEN.txt`
3. Choisis un code de verrouillage (6 caractères ou plus) : il chiffre le jeton sur ton téléphone.

Astuce : dans le navigateur du téléphone, « Ajouter à l'écran d'accueil » pour l'ouvrir comme une appli.

Aucune bibliothèque externe, aucun traceur. Tout ce qui vient du serveur est affiché comme du texte
(un pseudo piégé ne peut pas exécuter de script).
