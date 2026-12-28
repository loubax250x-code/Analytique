/* Vrais résultats des modèles du catalogue (page Modèles, onglet Exemples). */
window.NEXO_EXEMPLES = {
 "note": "De vrais résultats, faits pendant les essais sur un ordinateur sans carte graphique. Les vitesses affichées sont calculées pour ton Jetson. Appuie sur une image pour la voir en grand.",
 "groupes": [
  {
   "id": "dragon",
   "titre": "ELISA · le même dragon",
   "sous": "Une seule demande, un modèle différent à chaque fois : « un petit dragon bleu endormi sur un vieux livre »"
  },
  {
   "id": "abbaye",
   "titre": "ELISA · la même abbaye",
   "sous": "« Une ancienne abbaye dans une vallée de sapins brumeuse, au lever du soleil »"
  },
  {
   "id": "video",
   "titre": "FRED · vidéos",
   "sous": "Deux secondes, animées en vrai"
  },
  {
   "id": "code",
   "titre": "OXYGÈNE · pages web",
   "sous": "Capture de la page écrite par l'IA, sans aucune retouche"
  },
  {
   "id": "vue",
   "titre": "QUYN · elle regarde une image",
   "sous": "Ce que QUYN a compris de l'image"
  },
  {
   "id": "texte",
   "titre": "ZÉPHYR · la même question",
   "sous": "« Explique à un enfant de 8 ans comment les moines construisaient une abbaye, en 4 phrases »"
  },
  {
   "id": "3d",
   "titre": "HAYWEN · photo vers modèle 3D",
   "vide": "Pas encore d'exemple : ses moteurs 3D n'ont pas encore été essayés en vrai."
  }
 ],
 "liste": [
  {
   "groupe": "dragon",
   "modele": "sdxs-512",
   "nom": "SDXS 512",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "sdxs-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "sdxs-512",
   "nom": "SDXS 512",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "sdxs-abbaye.webp"
  },
  {
   "groupe": "dragon",
   "modele": "dreamshaper-8-lcm",
   "nom": "DreamShaper 8 LCM",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "dream-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "dreamshaper-8-lcm",
   "nom": "DreamShaper 8 LCM",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "dream-abbaye.webp"
  },
  {
   "groupe": "dragon",
   "modele": "sdxl-turbo",
   "nom": "SDXL Turbo",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "turbo-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "sdxl-turbo",
   "nom": "SDXL Turbo",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "turbo-abbaye.webp"
  },
  {
   "groupe": "dragon",
   "modele": "segmind-vegart",
   "nom": "Segmind VegaRT",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "vegart-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "segmind-vegart",
   "nom": "Segmind VegaRT",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "vegart-abbaye.webp"
  },
  {
   "groupe": "dragon",
   "modele": "flux2-klein-4b",
   "nom": "FLUX.2 klein 4B",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "flux-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "flux2-klein-4b",
   "nom": "FLUX.2 klein 4B",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "flux-abbaye.webp"
  },
  {
   "groupe": "video",
   "modele": "animatediff-v2",
   "nom": "AnimateDiff v2",
   "titre": "un bateau",
   "demande": "un voilier sur la mer",
   "fichier": "bateau.webp"
  },
  {
   "groupe": "video",
   "modele": "animatediff-v2",
   "nom": "AnimateDiff v2",
   "titre": "un feu de camp",
   "demande": "un feu de camp devant une forêt de sapins enneigée, la nuit, avec des étincelles",
   "fichier": "fred-feu.webp"
  },
  {
   "groupe": "code",
   "modele": "qwen2.5-coder-1.5b",
   "nom": "Qwen2.5 Coder 1.5B",
   "titre": "un morpion",
   "demande": "Fais une page web : un jeu du morpion à deux joueurs, avec un joli style sombre et un bouton recommencer.",
   "fichier": "code-oxy2-jeu.webp",
   "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Morpion de NEXO<\/title>\n    <style>\n        body {\n            background-color: #121212;\n            color: #f1f1f1;\n            font-family: Arial, sans-serif;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            height: 100vh;\n            margin: 0;\n        }\n        .board {\n            display: grid;\n            grid-template-columns: repeat(3, 100px);\n            grid-gap: 10px;\n            width: 300px;\n        }\n        .cell {\n            width: 100px;\n            height: 100px;\n            background-color: #2b2b2b;\n            border-radius: 50%;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            font-size: 2em;\n            cursor: pointer;\n        }\n        .cell:hover {\n            background-color: #3a3a3a;\n        }\n        .winner {\n            color: #f1f1f1;\n            font-size: 3em;\n            text-align: center;\n        }\n        .button {\n            padding: 10px 20px;\n            font-size: 1.5em;\n            background-color: #1b1b1b;\n            color: #f1f1f1;\n            border: none;\n            border-radius: 5px;\n            cursor: pointer;\n        }\n        .button:hover {\n            background-color: #2a2a2a;\n        }\n    <\/style>\n<\/head>\n<body>\n    <div class=\"board\">\n        <div class=\"cell\" data-row=\"0\" data-col=\"0\"><\/div>\n        <div class=\"cell\" data-row=\"0\" data-col=\"1\"><\/div>\n        <div class=\"cell\" data-row=\"0\" data-col=\"2\"><\/div>\n        <div class=\"cell\" data-row=\"1\" data-col=\"0\"><\/div>\n        <div class=\"cell\" data-row=\"1\" data-col=\"1\"><\/div>\n        <div class=\"cell\" data-row=\"1\" data-col=\"2\"><\/div>\n        <div class=\"cell\" data-row=\"2\" data-col=\"0\"><\/div>\n        <div class=\"cell\" data-row=\"2\" data-col=\"1\"><\/div>\n        <div class=\"cell\" data-row=\"2\" data-col=\"2\"><\/div>\n    <\/div>\n    <button class=\"button\" onclick=\"restartGame()\">Recommencer<\/button>\n\n    <script>\n        let currentPlayer = 'X';\n        let board = ['', '', '', '', '', '', '', '', ''];\n        let gameWon = false;\n\n        function checkWin() {\n            const winConditions = [\n                [0, 1, 2], [3, 4, 5], [6, 7, 8],\n                [0, 3, 6], [1, 4, 7], [2, 5, 8],\n                [0, 4, 8], [2, 4, 6]\n            ];\n\n            for (let condition of winConditions) {\n                if (board[condition[0]] === currentPlayer && board[condition[1]] === currentPlayer && board[condition[2]] === currentPlayer) {\n                    gameWon = true;\n                    document.querySelector('.winner').textContent = `Le joueur ${currentPlayer} a gagné!`;\n                    return;\n                }\n            }\n        }\n\n        function checkDraw() {\n            if (!gameWon && board.every(cell => cell !== '')) {\n                gameWon = true;\n                document.querySelector('.winner').textContent = \"Match nul!\";\n            }\n        }\n\n        function cellClicked(row, col) {\n            if (board[row * 3 + col] === '') {\n                board[row * 3 + col] = currentPlayer;\n                checkWin();\n                checkDraw();\n                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';\n                document.querySelector(`.cell[data-row=\"${row}\"][data-col=\"${col}\"]`).textContent = currentPlayer;\n            }\n        }\n\n        function restartGame() {\n            currentPlayer = 'X';\n            board = ['', '', '', '', '', '', '', '', ''];\n            gameWon = false;\n            document.querySelector('.winner').textContent = '';\n            document.querySelectorAll('.cell').forEach(cell => cell.textContent = '');\n        }\n\n        document.querySelectorAll('.cell').forEach(cell => {\n            cell.addEventListener('click', () => cellClicked(parseInt(cell.getAttribute('data-row')), parseInt(cell.getAttribute('data-col'))));\n        });\n    <\/script>\n<\/body>\n<\/html>",
   "note": "On peut jouer à deux, mais l'annonce du gagnant ne marche pas : ce petit modèle a oublié la zone de texte."
  },
  {
   "groupe": "vue",
   "modele": "qwen3-vl-2b",
   "nom": "Qwen3 VL 2B",
   "titre": "un dessin",
   "demande": "Que vois-tu ?",
   "fichier": "flux-dragon.webp",
   "reponse": "Dans une chambre sombre et éclairée par des bougies, un petit animal bleu comme un chat ou un jeune dragon dort sur un vieux livre usé. Le texte écrit à l'encre cursive est visible sur le livre mais on ne peut pas lire son contenu. Les livres empilés autour créent une atmosphère de study ou de bibliothèque.",
   "note": "QUYN regarde l'image, puis ZÉPHYR 3 (LFM3 1.7B) écrit la phrase."
  },
  {
   "groupe": "vue",
   "modele": "qwen3-vl-2b",
   "nom": "Qwen3 VL 2B",
   "titre": "une carte de boulangerie",
   "demande": "Combien coûte le Kouglof ?",
   "fichier": "menu.webp",
   "reponse": "Le Kouglof coûte 12,00 €.",
   "note": "QUYN lit la carte, puis la réponse est écrite par l'autre IA."
  },
  {
   "groupe": "texte",
   "modele": "lfm2.5-350m",
   "nom": "LFM2.5 350M",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "Les moines construisaient l'abbaye avec des murs solides et un toit en ardoise, utilisant le bois pour les structures principales. Ils gardaient la connaissance des secrets par les livres et se racontaient leurs histoires aux villageois tous les jours."
  },
  {
   "groupe": "texte",
   "modele": "lfm3-1.7b",
   "nom": "LFM3 1.7B",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "Les moines construisaient une abbaye au Moyen Âge en trouvant d'abord un champ ou une forêt libre, puis ils chassaient le broussaille et les arbres pour faire de la terre à cultiver. Ils y installèrent des fermes et des granges où les moines élevaient du pain. Puis ils construisirent des bâtiments de pierre autour de ces fermes, en faisant des églises, des cuisines et des bibliothèques. Enfin, ils vivaient dans la communauté et priaient ensemble pour que tout se maintienne.\n\nVoilà en 4 phrases, comme tu veux ! 😊"
  }
 ]
};
