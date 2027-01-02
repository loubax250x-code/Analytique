# Analytique NEXO

Le tableau de bord du serveur NEXO (dossier `serveur/` du dépôt `Nexo-test-`). Une page simple, sans bibliothèque, qui marche sur téléphone et sur ordinateur.

## Les pages

| Page | Ce qu'on y voit |
| --- | --- |
| Accueil | Dépense du jour et du mois, budget restant, prévision, demandes, état de chaque IA (pause en deux touches) |
| Dépenses | Coût par jour, par IA, par effort, par mois, par usage et par compte, prix des API |
| Limites | Budget du jour et du mois, limites par personne (modifiables), personnes proches de leur limite |
| Direct | Nouveaux comptes, signalements, suspensions, attaques, pannes, au fur et à mesure |
| Comptes | Recherche, fiche, avertir, suspendre, rendre les limites, supprimer |
| Gestion | Signalements, suspensions, annonces, consignes des IA, sécurité, appareils, codes |

Le contenu des messages n'apparaît nulle part : le serveur ne l'enregistre pas.

## Première connexion

1. Sur la machine du serveur : `python3 serveur.py code-admin`. Le code marche une seule fois, pendant 1 heure.
2. Ouvrir Analytique, entrer ce code, puis choisir un pseudo et 3 codes différents. Il faut les noter : personne ne peut les redonner.
3. Les fois suivantes, sur un appareil connu, le premier code suffit. Sur un nouvel appareil, il faut les 3.

L'adresse du serveur se change sur l'écran de connexion. Par défaut : `https://api.nexoagi.fr`. L'adresse de ce site doit être dans `SITES_ADMIN`, dans `serveur/reglages.py`.

## Sécurité

- Un seul compte existe, et il ne peut plus en être créé d'autre ensuite.
- Aucun code ni aucune clé d'API n'est gardé ici.
- L'appli se verrouille après 10 minutes d'absence.
- Tout ce qui vient du serveur est affiché comme du texte : un pseudo piégé ne peut rien exécuter.

## Les fichiers

`index.html` la page, `style.css` l'apparence, `charts.js` les graphiques, `app.js` tout le reste.
