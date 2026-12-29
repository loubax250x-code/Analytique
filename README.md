# Analytique NEXO

Tableau de bord administrateur du serveur NEXO, fait pour le téléphone.

- Statistiques : requêtes par jour, par mois, par heure, nouveaux comptes, niveaux de réflexion
- Système : RAM partagée du Jetson (limite des IA 6 Go), processeur, GPU, températures
- Modèles : catalogue Hugging Face choisi pour le Jetson, installation en un appui (la route se crée toute seule), IA principale,
  vitesse calculée et mesurée, stockage libre
- Exemples : vrais résultats des modèles (images, vidéos, objets 3D à tourner au doigt, réponses), pour choisir en connaissance de cause
- En direct : comptes créés ou supprimés, signalements, vues des nouveautés, chats de ban, bans, incidents
- Comptes : liste, recherche, détail, avertir, bannir, supprimer
- Gestion : signalements, bans et chat de ban, annonces et leurs vues, état des IA, prompts système,
  maintenance, sécurité

## Mise en ligne (GitHub Pages)

Settings → Pages → Source : « Deploy from a branch » → Branch : `main` / `(root)` → Save.
Le site sera à l'adresse https://loubax250x-code.github.io/Analytique/ (GitHub Pages gratuit demande un dépôt public).

## Préparer sans Jetson

Tant que le Jetson ne répond pas, le site demande le pseudo et les 3 codes du compte unique, puis montre le catalogue, les
exemples et la puissance calculée. Rien ne s'installe et aucune donnée du serveur n'est montrée.

- Un seul compte existe. Il a été créé à l'avance : le site n'a aucun bouton pour en créer un autre.
- Le contenu du dossier `coffre/` est chiffré (AES-256-GCM). La clé se calcule avec le pseudo et les 3 codes (PBKDF2-SHA-256) :
  sans eux, télécharger les fichiers du dépôt ne donne rien.
- Les codes ne sont ni dans ce dépôt, ni gardés sur le téléphone. Le téléphone garde seulement une clé que le navigateur
  refuse de montrer, jusqu'à « Se déconnecter ».
- Si les codes sont changés plus tard sur le Jetson, cette partie sans Jetson garde les premiers codes.
- Le dossier est fabriqué par `scripts/coffre.py` du serveur.

## Première connexion au Jetson

1. Le Jetson doit avoir le serveur NEXO 4 (`sudo python3 server.py install`).
2. Le compte unique y est déjà : ouvre ce site et donne tes 3 codes, un par passage.

Ensuite : 3 passages, un code chacun. Sur un appareil déjà connu, le code 1 suffit pendant 30 jours.
Codes perdus : `sudo python3 server.py reset-compte` sur le Jetson, puis crée de nouveaux codes dans l'heure, depuis le Wi-Fi
de la maison. Les codes ne sont jamais gardés sur le téléphone.

Astuce : dans le navigateur du téléphone, « Ajouter à l'écran d'accueil » pour l'ouvrir comme une appli.

Aucune bibliothèque externe, aucun traceur. Tout ce qui vient du serveur est affiché comme du texte
(un pseudo piégé ne peut pas exécuter de script).
