# Analytique NEXO

Tableau de bord administrateur du serveur NEXO, fait pour le téléphone.

- Statistiques : requêtes par jour, par mois, par heure, nouveaux comptes, niveaux de réflexion
- Système : RAM partagée du Jetson (limite des IA 6,5 Go), processeur, GPU, températures
- Modèles : catalogue Hugging Face choisi pour le Jetson, installation en un appui (la route se crée toute seule), IA principale,
  vitesse calculée et mesurée, stockage libre
- Exemples : vrais résultats des modèles (dossier `exemples/`), pour choisir en connaissance de cause
- En direct : comptes créés ou supprimés, signalements, vues des nouveautés, chats de ban, bans, incidents
- Comptes : liste, recherche, détail, avertir, bannir, supprimer
- Gestion : signalements, bans et chat de ban, annonces et leurs vues, état des IA, prompts système,
  maintenance, sécurité

## Mise en ligne (GitHub Pages)

Settings → Pages → Source : « Deploy from a branch » → Branch : `main` / `(root)` → Save.
Le site sera à l'adresse https://loubax250x-code.github.io/Analytique/ (GitHub Pages gratuit demande un dépôt public).

## Préparer sans Jetson

Tant qu'aucun serveur NEXO 4 ne répond, « Voir les modèles » ouvre le catalogue, les exemples et la puissance calculée.
C'est une copie (`exemples/catalogue.js`) : rien ne s'installe et aucune donnée du serveur n'est montrée.

## Première connexion

1. Le Jetson doit avoir le serveur NEXO 4 (`sudo python3 server.py install`).
2. Dans l'heure qui suit, ouvre ce site **depuis le Wi-Fi de la maison** : il propose de créer le compte unique.
3. Choisis un pseudo et 3 codes différents, et note-les. Après, plus personne ne peut créer de compte.

Ensuite : 3 passages, un code chacun. Sur un appareil déjà connu, le code 1 suffit pendant 30 jours.
Codes perdus : `sudo python3 server.py reset-compte` sur le Jetson. Les codes ne sont jamais gardés sur le téléphone.

Astuce : dans le navigateur du téléphone, « Ajouter à l'écran d'accueil » pour l'ouvrir comme une appli.

Aucune bibliothèque externe, aucun traceur. Tout ce qui vient du serveur est affiché comme du texte
(un pseudo piégé ne peut pas exécuter de script).
