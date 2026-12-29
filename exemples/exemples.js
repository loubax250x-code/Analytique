/* Vrais résultats des modèles du catalogue (page Modèles, onglet Exemples). */
window.NEXO_EXEMPLES = {
 "note": "De vrais résultats, faits pendant les essais sur un ordinateur sans carte graphique. Le premier de chaque ligne est ton modèle actuel, pour comparer. Les vitesses affichées sont calculées pour ton Jetson. Appuie sur une image pour la voir en grand.",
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
   "id": "ecrit",
   "titre": "ELISA · du texte dans l'image",
   "sous": "« Une pancarte en bois dans la neige avec écrit \"NEXO\" »"
  },
  {
   "id": "video",
   "titre": "FRED · vidéos",
   "sous": "Deux secondes, animées en vrai"
  },
  {
   "id": "code",
   "titre": "OXYGÈNE · le même morpion",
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
   "vide": "Pas encore d'exemple : son moteur 3D n'a pas encore été essayé en vrai."
  }
 ],
 "liste": [
  {
   "groupe": "dragon",
   "modele": "origine-elisa",
   "nom": "ELISA 1 (actuel)",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "e1-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "origine-elisa",
   "nom": "ELISA 1 (actuel)",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "e1-abbaye.webp"
  },
  {
   "groupe": "ecrit",
   "modele": "origine-elisa",
   "nom": "ELISA 1 (actuel)",
   "titre": "la pancarte",
   "demande": "une pancarte en bois dans une forêt de sapins enneigée avec écrit \"NEXO\", photo",
   "fichier": "e1-texte.webp"
  },
  {
   "groupe": "dragon",
   "modele": "minit2i-258m",
   "nom": "MiniT2I 258M",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "m-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "minit2i-258m",
   "nom": "MiniT2I 258M",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "m-abbaye.webp"
  },
  {
   "groupe": "ecrit",
   "modele": "minit2i-258m",
   "nom": "MiniT2I 258M",
   "titre": "la pancarte",
   "demande": "une pancarte en bois dans une forêt de sapins enneigée avec écrit \"NEXO\", photo",
   "fichier": "m-texte.webp"
  },
  {
   "groupe": "dragon",
   "modele": "anima-turbo",
   "nom": "Anima Turbo 2B",
   "titre": "le dragon",
   "demande": "un petit dragon bleu endormi sur un vieux livre, à la lueur des bougies",
   "fichier": "a-dragon.webp"
  },
  {
   "groupe": "abbaye",
   "modele": "anima-turbo",
   "nom": "Anima Turbo 2B",
   "titre": "l'abbaye",
   "demande": "une ancienne abbaye de pierre dans une vallée de sapins brumeuse, montagnes, lever de soleil doré, oiseaux",
   "fichier": "a-abbaye.webp"
  },
  {
   "groupe": "ecrit",
   "modele": "anima-turbo",
   "nom": "Anima Turbo 2B",
   "titre": "la pancarte",
   "demande": "une pancarte en bois dans une forêt de sapins enneigée avec écrit \"NEXO\", photo",
   "fichier": "a-texte.webp"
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
   "groupe": "ecrit",
   "modele": "flux2-klein-4b",
   "nom": "FLUX.2 klein 4B",
   "titre": "la pancarte",
   "demande": "une pancarte en bois dans une forêt de sapins enneigée avec écrit \"NEXO\", photo",
   "fichier": "k-texte.webp"
  },
  {
   "groupe": "video",
   "modele": "self-forcing-1.3b",
   "nom": "Self-Forcing 1.3B",
   "titre": "un feu de camp",
   "demande": "un feu de camp devant une forêt de sapins enneigée, la nuit, avec des étincelles",
   "fichier": "feu.webp"
  },
  {
   "groupe": "code",
   "modele": "origine-oxygene",
   "nom": "OXYGÈNE 1 (actuel)",
   "titre": "un morpion",
   "demande": "Fais une page web : un jeu du morpion à deux joueurs, avec un joli style sombre et un bouton recommencer. Affiche le gagnant.",
   "fichier": "code-origine-oxygene.webp",
   "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Game of Morpion<\/title>\n    <style>\n        body {\n            font-family: Arial, sans-serif;\n            background-color: #333;\n            color: #fff;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            height: 100vh;\n            margin: 0;\n        }\n        .game-container {\n            background-color: #fff;\n            border-radius: 10px;\n            padding: 20px;\n            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\n        }\n        .player {\n            background-color: #f0f0f0;\n            border-radius: 5px;\n            padding: 10px;\n            box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);\n        }\n        .player:hover {\n            background-color: #e0e0e0;\n        }\n        .player1 {\n            color: #fff;\n        }\n        .player2 {\n            color: #000;\n        }\n        .winner {\n            background-color: #000;\n            color: #fff;\n            border-radius: 5px;\n            padding: 10px;\n            box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);\n        }\n        .winner:hover {\n            background-color: #000;\n        }\n        .restart {\n            background-color: #000;\n            color: #fff;\n            border-radius: 5px;\n            padding: 10px;\n            box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);\n        }\n        .restart:hover {\n            background-color: #000;\n        }\n    <\/style>\n<\/head>\n<body>\n    <div class=\"game-container\">\n        <div class=\"player player1\">\n            <h1>Joueur 1<\/h1>\n            <div class=\"board\">\n                <div class=\"cell\">1<\/div>\n                <div class=\"cell\">2<\/div>\n                <div class=\"cell\">3<\/div>\n                <div class=\"cell\">4<\/div>\n                <div class=\"cell\">5<\/div>\n                <div class=\"cell\">6<\/div>\n                <div class=\"cell\">7<\/div>\n                <div class=\"cell\">8<\/div>\n                <div class=\"cell\">9<\/div>\n            <\/div>\n        <\/div>\n        <div class=\"player player2\">\n            <h1>Joueur 2<\/h1>\n            <div class=\"board\">\n                <div class=\"cell\">1<\/div>\n                <div class=\"cell\">2<\/div>\n                <div class=\"cell\">3<\/div>\n                <div class=\"cell\">4<\/div>\n                <div class=\"cell\">5<\/div>\n                <div class=\"cell\">6<\/div>\n                <div class=\"cell\">7<\/div>\n                <div class=\"cell\">8<\/div>\n                <div class=\"cell\">9<\/div>\n            <\/div>\n        <\/div>\n        <div class=\"restart\">\n            <button onclick=\"restartGame()\">Recommencer<\/button>\n        <\/div>\n    <\/div>\n\n    <script>\n        function restartGame() {\n            // Réinitialisation du jeu\n            // Code pour réinitialiser le jeu ici\n            alert(\"Le jeu a été réinitialisé.\");\n        }\n    <\/script>\n<\/body>\n<\/html>\n",
   "note": "Ici OXYGÈNE 1 répond seule, sans l'aide du serveur : elle a oublié les cases du jeu."
  },
  {
   "groupe": "code",
   "modele": "iteracoder-2b",
   "nom": "IteraCoder 2B",
   "titre": "un morpion",
   "demande": "Fais une page web : un jeu du morpion à deux joueurs, avec un joli style sombre et un bouton recommencer. Affiche le gagnant.",
   "fichier": "code-iteracoder-2b.webp",
   "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Jeu du Morpion - NEXO<\/title>\n    <style>\n        /* --- CSS --- */\n        \n        /* Reset et base */\n        * {\n            box-sizing: border-box;\n            margin: 0;\n            padding: 0;\n        }\n\n        body {\n            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n            background-color: #121212; /* Fond très sombre */\n            color: #e0e0e0; /* Texte clair */\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n            justify-content: center;\n            min-height: 100vh;\n        }\n\n        h1 {\n            margin-bottom: 20px;\n            font-weight: 300;\n            letter-spacing: 2px;\n            text-transform: uppercase;\n            color: #4caf50; /* Vert NEXO */\n        }\n\n        /* Le conteneur du jeu */\n        .game-container {\n            background-color: #1e1e1e;\n            padding: 20px;\n            border-radius: 15px;\n            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);\n            text-align: center;\n            width: 320px;\n        }\n\n        /* Le tableau 3x3 */\n        .board {\n            display: grid;\n            grid-template-columns: repeat(3, 1fr);\n            gap: 10px;\n            margin-bottom: 20px;\n        }\n\n        .cell {\n            background-color: #2c2c2c;\n            height: 80px;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            font-size: 3rem;\n            font-weight: bold;\n            border-radius: 8px;\n            cursor: pointer;\n            transition: background-color 0.3s ease, transform 0.1s;\n            user-select: none;\n        }\n\n        /* Effet de survol */\n        .cell:hover {\n            background-color: #383838;\n        }\n\n        /* Effet de clic (sélection) */\n        .cell.selected {\n            background-color: #4caf50; /* Vert clair pour la sélection */\n            color: #000;\n        }\n\n        /* Cellule occupée */\n        .cell.taken {\n            cursor: default;\n        }\n\n        /* Bouton */\n        button {\n            background-color: #4caf50;\n            color: white;\n            border: none;\n            padding: 12px 24px;\n            font-size: 1rem;\n            border-radius: 50px;\n            cursor: pointer;\n            transition: background-color 0.3s, transform 0.1s;\n            font-weight: bold;\n            text-transform: uppercase;\n            letter-spacing: 1px;\n        }\n\n        button:hover {\n            background-color: #45a049;\n        }\n\n        button:active {\n            transform: scale(0.98);\n        }\n\n        /* Messages de statut */\n        .status {\n            margin-top: 15px;\n            font-size: 1.2rem;\n            height: 1.5em; /* Empêche le saut de ligne */\n        }\n\n        .status span {\n            font-weight: bold;\n        }\n\n        .status.winner {\n            color: #ff9800; /* Orange pour le gagnant */\n        }\n\n        /* Responsive pour mobile */\n        @media (max-width: 400px) {\n            .cell {\n                height: 70px;\n                font-size: 2.5rem;\n            }\n        }\n    <\/style>\n<\/head>\n<body>\n\n    <h1>NEXO - Tic-Tac-Toe<\/h1>\n\n    <div class=\"game-container\">\n        <div class=\"board\" id=\"board\">\n            <!-- Les cases seront générées ici par JS -->\n        <\/div>\n\n        <div class=\"status\" id=\"status\">\n            <span id=\"statusText\">C'est à vous de jouer<\/span>\n        <\/div>\n\n        <button id=\"restartBtn\">Recommencer<\/button>\n    <\/div>\n\n    <script>\n        /* --- JavaScript --- */\n\n        // Configuration\n        const boardElement = document.getElementById('board');\n        const statusText = document.getElementById('statusText');\n        const restartBtn = document.getElementById('restartBtn');\n        \n        // État du jeu\n        let currentPlayer = 'X'; // X commence\n        let gameActive = true;\n        let gameState = [\"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\"];\n\n        // Messages\n        const winningMessage = () => `🎉 ${currentPlayer} a gagné !`;\n        const drawMessage = () => `🤝 C'est un match nul !`;\n        const currentPlayerTurn = () => `C'est à vous de jouer, ${currentPlayer}`;\n\n        // Initialisation du tableau HTML\n        function createBoard() {\n            boardElement.innerHTML = '';\n            for (let i = 0; i < 9; i++) {\n                const cell = document.createElement('div');\n                cell.classList.add('cell');\n                cell.setAttribute('data-index', i);\n                cell.addEventListener('click', handleCellClick);\n                boardElement.appendChild(cell);\n            }\n        }\n\n        // Gestion du clic sur une case\n        function handleCellClick(event) {\n            const clickedCell = event.target;\n            const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));\n\n            // Si la case est déjà occupée ou le jeu est terminé, on ne fait rien\n            if (gameState[clickedCellIndex] !== \"\" || !gameActive) {\n                return;\n            }\n\n            // Mise à jour de l'état du jeu\n            gameState[clickedCellIndex] = currentPlayer;\n            clickedCell.innerText = currentPlayer;\n            clickedCell.classList.add('taken');\n            clickedCell.classList.add('selected'); // Ajoute la classe de sélection\n\n            // Vérification de la victoire\n            checkResult();\n        }\n\n        // Vérification des conditions de victoire\n        function checkResult() {\n            const winningConditions = [\n                [0, 1, 2], // Première ligne\n                [3, 4, 5], // Deuxième ligne\n                [6, 7, 8], // Troisième ligne\n                [0, 3, 6], // Première colonne\n                [1, 4, 7], // Deuxième colonne\n                [2, 5, 8], // Troisième colonne\n                [0, 4, 8], // Diagonale principale\n                [2, 4, 6]  // Diagonale secondaire\n            ];\n\n            let roundWon = false;\n\n            for (let i = 0; i < winningConditions.length; i++) {\n                const winCondition = winningConditions[i];\n                let a = gameState[winCondition[0]];\n                let b = gameState[winCondition[1]];\n                let c = gameState[winCondition[2]];\n\n                if (a === '' || b === '' || c === '') {\n                    continue;\n                }\n                if (a === b && b === c) {\n                    roundWon = true;\n                    break;\n                }\n            }\n\n            if (roundWon) {\n                statusText.innerText = winningMessage();\n                gameActive = false;\n                return;\n            }\n\n            // Vérification du draw (match nul)\n            let roundDraw = !gameState.includes(\"\");\n            if (roundDraw) {\n                statusText.innerText = drawMessage();\n                gameActive = false;\n                return;\n            }\n\n            // Tour suivant\n            currentPlayer = currentPlayer === \"X\" ? \"O\" : \"X\";\n            statusText.innerText = currentPlayerTurn();\n        }\n\n        // Bouton de recommencer\n        function restartGame() {\n            gameActive = true;\n            currentPlayer = \"X\";\n            gameState = [\"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\"];\n            statusText.innerText = currentPlayerTurn();\n            \n            // Réinitialisation visuelle\n            createBoard();\n        }\n\n        // Écouteur pour le bouton\n        restartBtn.addEventListener('click', restartGame);\n\n        // Lancer le jeu au chargement\n        createBoard();\n\n    <\/script>\n<\/body>\n<\/html>\n",
   "note": "Le jeu marche vraiment : on joue à deux et le gagnant s'affiche."
  },
  {
   "groupe": "code",
   "modele": "qwen3.5-4b-code",
   "nom": "Qwen3.5 4B",
   "titre": "un morpion",
   "demande": "Fais une page web : un jeu du morpion à deux joueurs, avec un joli style sombre et un bouton recommencer. Affiche le gagnant.",
   "fichier": "code-qwen3-5-4b-code.webp",
   "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Morpion NEXO - OXYGÈNE<\/title>\n    <style>\n        /* --- CSS : Le Style --- */\n        \n        :root {\n            --bg-color: #121212;\n            --card-bg: #1e1e1e;\n            --text-color: #e0e0e0;\n            --accent-x: #00e5ff; /* Cyan néon pour X */\n            --accent-o: #ff4081; /* Rose néon pour O */\n            --border-color: #333;\n        }\n\n        * {\n            box-sizing: border-box;\n            margin: 0;\n            padding: 0;\n            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n        }\n\n        body {\n            background-color: var(--bg-color);\n            color: var(--text-color);\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n            justify-content: center;\n            min-height: 100vh;\n        }\n\n        h1 {\n            font-size: 2.5rem;\n            margin-bottom: 10px;\n            text-transform: uppercase;\n            letter-spacing: 2px;\n            text-shadow: 0 0 10px rgba(255, 255, 255, 0.1);\n        }\n\n        .status {\n            margin-bottom: 20px;\n            font-size: 1.2rem;\n            font-weight: bold;\n            height: 1.5em; /* Pour éviter les sauts de ligne */\n        }\n\n        .board {\n            display: grid;\n            grid-template-columns: repeat(3, 100px);\n            grid-template-rows: repeat(3, 100px);\n            gap: 10px;\n            background-color: var(--border-color);\n            padding: 10px;\n            border-radius: 15px;\n            box-shadow: 0 10px 30px rgba(0,0,0,0.5);\n        }\n\n        .cell {\n            background-color: var(--card-bg);\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            font-size: 3.5rem;\n            font-weight: bold;\n            cursor: pointer;\n            border-radius: 8px;\n            transition: all 0.3s ease;\n            user-select: none;\n        }\n\n        .cell:hover {\n            background-color: #2a2a2a;\n            transform: scale(1.02);\n        }\n\n        /* Styles spécifiques aux joueurs */\n        .cell.x {\n            color: var(--accent-x);\n            text-shadow: 0 0 15px var(--accent-x);\n        }\n\n        .cell.o {\n            color: var(--accent-o);\n            text-shadow: 0 0 15px var(--accent-o);\n        }\n\n        /* Animation d'apparition */\n        .pop-in {\n            animation: pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);\n        }\n\n        @keyframes pop {\n            0% { transform: scale(0); opacity: 0; }\n            100% { transform: scale(1); opacity: 1; }\n        }\n\n        .btn-restart {\n            margin-top: 30px;\n            padding: 12px 30px;\n            font-size: 1rem;\n            background: transparent;\n            border: 2px solid var(--text-color);\n            color: var(--text-color);\n            border-radius: 50px;\n            cursor: pointer;\n            transition: all 0.3s ease;\n            text-transform: uppercase;\n            font-weight: bold;\n            letter-spacing: 1px;\n        }\n\n        .btn-restart:hover {\n            background-color: var(--text-color);\n            color: var(--bg-color);\n            box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);\n        }\n\n        /* Message de victoire */\n        .winner-message {\n            position: absolute;\n            top: 50%;\n            left: 50%;\n            transform: translate(-50%, -50%);\n            background-color: rgba(0, 0, 0, 0.9);\n            padding: 20px 40px;\n            border-radius: 10px;\n            border: 1px solid var(--accent-x);\n            text-align: center;\n            display: none; /* Caché par défaut */\n            z-index: 10;\n        }\n        \n        .winner-message h2 {\n            color: var(--accent-x);\n            margin-bottom: 10px;\n        }\n\n    <\/style>\n<\/head>\n<body>\n\n    <h1>Morpion NEXO<\/h1>\n    <div class=\"status\" id=\"status\">Tour du joueur X<\/div>\n\n    <div class=\"board\" id=\"board\">\n        <div class=\"cell\" data-index=\"0\"><\/div>\n        <div class=\"cell\" data-index=\"1\"><\/div>\n        <div class=\"cell\" data-index=\"2\"><\/div>\n        <div class=\"cell\" data-index=\"3\"><\/div>\n        <div class=\"cell\" data-index=\"4\"><\/div>\n        <div class=\"cell\" data-index=\"5\"><\/div>\n        <div class=\"cell\" data-index=\"6\"><\/div>\n        <div class=\"cell\" data-index=\"7\"><\/div>\n        <div class=\"cell\" data-index=\"8\"><\/div>\n    <\/div>\n\n    <button class=\"btn-restart\" id=\"restartBtn\">Recommencer<\/button>\n\n    <!-- Message de victoire flottant -->\n    <div class=\"winner-message\" id=\"winnerMsg\">\n        <h2 id=\"winnerText\">Joueur X Gagne !<\/h2>\n    <\/div>\n\n    <script>\n        /* --- JavaScript : La Logique --- */\n\n        // Sélection des éléments du DOM\n        const statusDisplay = document.getElementById('status');\n        const cells = document.querySelectorAll('.cell');\n        const restartBtn = document.getElementById('restartBtn');\n        const winnerMsg = document.getElementById('winnerMsg');\n        const winnerText = document.getElementById('winnerText');\n\n        // Variables de jeu\n        let gameActive = true;\n        let currentPlayer = \"X\";\n        let gameState = [\"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\"];\n\n        // Messages\n        const winningMessage = () => `Le joueur ${currentPlayer} a gagné !`;\n        const drawMessage = () => `Match nul !`;\n        const currentPlayerTurn = () => `Tour du joueur ${currentPlayer}`;\n\n        // Les combinaisons gagnantes (lignes, colonnes, diagonales)\n        const winningConditions = [\n            [0, 1, 2],\n            [3, 4, 5],\n            [6, 7, 8],\n            [0, 3, 6],\n            [1, 4, 7],\n            [2, 5, 8],\n            [0, 4, 8],\n            [2, 4, 6]\n        ];\n\n        // Écouteurs d'événements\n        cells.forEach(cell => cell.addEventListener('click', handleCellClick));\n        restartBtn.addEventListener('click', handleRestartGame);\n\n        // Fonction principale au clic\n        function handleCellClick(event) {\n            const clickedCell = event.target;\n            const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));\n\n            // Si la case est déjà remplie ou si le jeu est fini, on ignore\n            if (gameState[clickedCellIndex] !== \"\" || !gameActive) {\n                return;\n            }\n\n            handleCellPlayed(clickedCell, clickedCellIndex);\n            handleResultValidation();\n        }\n\n        // Met à jour l'état du jeu et l'affichage\n        function handleCellPlayed(clickedCell, clickedCellIndex) {\n            gameState[clickedCellIndex] = currentPlayer;\n            \n            // Ajout de la classe CSS pour la couleur (x ou o)\n            clickedCell.classList.add(currentPlayer.toLowerCase());\n            \n            // Ajout de l'animation\n            clickedCell.innerHTML = currentPlayer;\n            clickedCell.classList.add('pop-in');\n        }\n\n        // Vérifie si quelqu'un a gagné ou si c'est un match nul\n        function handleResultValidation() {\n            let roundWon = false;\n\n            for (let i = 0; i <= 7; i++) {\n                const winCondition = winningConditions[i];\n                let a = gameState[winCondition[0]];\n                let b = gameState[winCondition[1]];\n                let c = gameState[winCondition[2]];\n\n                if (a === '' || b === '' || c === '') {\n                    continue;\n                }\n                if (a === b && b === c) {\n                    roundWon = true;\n                    break;\n                }\n            }\n\n            if (roundWon) {\n                statusDisplay.innerHTML = winningMessage();\n                statusDisplay.style.color = currentPlayer === 'X' ? 'var(--accent-x)' : 'var(--accent-o)';\n                gameActive = false;\n                showWinner();\n                return;\n            }\n\n            // Vérification du match nul (si aucune case vide)\n            let roundDraw = !gameState.includes(\"\");\n            if (roundDraw) {\n                statusDisplay.innerHTML = drawMessage();\n                statusDisplay.style.color = 'var(--text-color)';\n                gameActive = false;\n                return;\n            }\n\n            // Changement de joueur\n            handlePlayerChange();\n        }\n\n        // Change le joueur (X -> O, O -> X)\n        function handlePlayerChange() {\n            currentPlayer = currentPlayer === \"X\" ? \"O\" : \"X\";\n            statusDisplay.innerHTML = currentPlayerTurn();\n        }\n\n        // Affiche le message de victoire sur l'écran\n        function showWinner() {\n            winnerText.innerText = winningMessage();\n            winnerMsg.style.display = 'block';\n        }\n\n        // Réinitialise tout le jeu\n        function handleRestartGame() {\n            gameActive = true;\n            currentPlayer = \"X\";\n            gameState = [\"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\"];\n            statusDisplay.innerHTML = currentPlayerTurn();\n            statusDisplay.style.color = 'var(--text-color)';\n            \n            winnerMsg.style.display = 'none';\n\n            cells.forEach(cell => {\n                cell.innerHTML = \"\";\n                cell.classList.remove('x', 'o', 'pop-in');\n            });\n        }\n    <\/script>\n<\/body>\n<\/html>\n",
   "note": "Le jeu marche vraiment, avec un joli effet néon : on joue à deux et le gagnant s'affiche."
  },
  {
   "groupe": "code",
   "modele": "jan-code-4b",
   "nom": "Jan Code 4B",
   "titre": "un morpion",
   "demande": "Fais une page web : un jeu du morpion à deux joueurs, avec un joli style sombre et un bouton recommencer. Affiche le gagnant.",
   "fichier": "code-jan-code-4b.webp",
   "code": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"/>\n  <title>Jeu du Morpion<\/title>\n  <style>\n    /* Style général du site */\n    body {\n      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n      background-color: #121212;\n      color: #e0e0e0;\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      min-height: 100vh;\n      margin: 0;\n      padding: 20px;\n      box-sizing: border-box;\n    }\n\n    h1 {\n      font-size: 2.5rem;\n      margin-bottom: 10px;\n      color: #00bfff;\n      text-shadow: 0 0 10px rgba(0, 191, 255, 0.5);\n    }\n\n    .game-container {\n      background-color: #1e1e1e;\n      padding: 30px;\n      border-radius: 15px;\n      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);\n      width: 100%;\n      max-width: 400px;\n      text-align: center;\n    }\n\n    .status {\n      font-size: 1.5rem;\n      margin-bottom: 20px;\n      font-weight: bold;\n      color: #00bfff;\n    }\n\n    .board {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      gap: 12px;\n      margin-bottom: 25px;\n    }\n\n    .cell {\n      width: 80px;\n      height: 80px;\n      background-color: #2a2a2a;\n      border: 2px solid #3a3a3a;\n      border-radius: 10px;\n      font-size: 3rem;\n      font-weight: bold;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      cursor: pointer;\n      transition: all 0.2s ease;\n    }\n\n    .cell:hover {\n      background-color: #3a3a3a;\n      transform: scale(1.03);\n    }\n\n    .cell.x {\n      color: #ff5722;\n    }\n\n    .cell.o {\n      color: #2196f3;\n    }\n\n    button {\n      background-color: #00bfff;\n      color: #121212;\n      border: none;\n      padding: 15px 30px;\n      font-size: 1.2rem;\n      border-radius: 25px;\n      cursor: pointer;\n      transition: all 0.3s ease;\n      box-shadow: 0 5px 15px rgba(0, 191, 255, 0.4);\n      font-weight: bold;\n    }\n\n    button:hover {\n      background-color: #0099cc;\n      transform: translateY(-2px);\n      box-shadow: 0 8px 20px rgba(0, 191, 255, 0.6);\n    }\n\n    button:active {\n      transform: translateY(0);\n    }\n\n    .winner {\n      font-size: 2rem;\n      margin-top: 10px;\n      color: #ffeb3b;\n      font-weight: bold;\n      text-shadow: 0 0 10px rgba(255, 235, 59, 0.6);\n    }\n  <\/style>\n<\/head>\n<body>\n  <div class=\"game-container\">\n    <h1>🎯 Morpion<\/h1>\n    <div class=\"status\" id=\"status\">Joueur X commence<\/div>\n    <div class=\"board\" id=\"board\">\n      <div class=\"cell\" data-index=\"0\"><\/div>\n      <div class=\"cell\" data-index=\"1\"><\/div>\n      <div class=\"cell\" data-index=\"2\"><\/div>\n      <div class=\"cell\" data-index=\"3\"><\/div>\n      <div class=\"cell\" data-index=\"4\"><\/div>\n      <div class=\"cell\" data-index=\"5\"><\/div>\n      <div class=\"cell\" data-index=\"6\"><\/div>\n      <div class=\"cell\" data-index=\"7\"><\/div>\n      <div class=\"cell\" data-index=\"8\"><\/div>\n    <\/div>\n    <div class=\"winner\" id=\"winner\"><\/div>\n    <button id=\"restart\">🔄 Recommencer<\/button>\n  <\/div>\n\n  <script>\n    // Élément du DOM\n    const board = document.getElementById(\"board\");\n    const cells = document.querySelectorAll(\".cell\");\n    const status = document.getElementById(\"status\");\n    const winnerDisplay = document.getElementById(\"winner\");\n    const restartButton = document.getElementById(\"restart\");\n\n    // Variables de jeu\n    let currentPlayer = \"X\";\n    let gameState = [\"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\"]; // Tableau de jeu\n    let gameActive = true;\n\n    // Fonctions\n    const handleCellClick = (e) => {\n      const clickedCell = e.target;\n      const clickedIndex = parseInt(clickedCell.getAttribute(\"data-index\"));\n\n      // Vérifie si la case est déjà occupée ou si la partie est terminée\n      if (gameState[clickedIndex] !== \"\" || !gameActive) {\n        return;\n      }\n\n      // Met à jour le jeu\n      gameState[clickedIndex] = currentPlayer;\n      clickedCell.textContent = currentPlayer;\n      clickedCell.classList.add(currentPlayer.toLowerCase());\n\n      // Vérifie si le joueur a gagné\n      if (checkWin()) {\n        status.textContent = `🎉 Le joueur ${currentPlayer} a gagné !`;\n        gameActive = false;\n        winnerDisplay.textContent = `Le joueur ${currentPlayer} a gagné !`;\n        return;\n      }\n\n      // Vérifie si le jeu est nul\n      if (gameState.every(cell => cell !== \"\")) {\n        status.textContent = \"🤝 Match nul !\";\n        gameActive = false;\n        winnerDisplay.textContent = \"Match nul !\";\n        return;\n      }\n\n      // Change de joueur\n      currentPlayer = currentPlayer === \"X\" ? \"O\" : \"X\";\n      status.textContent = `Joueur ${currentPlayer} à jouer`;\n    };\n\n    const checkWin = () => {\n      const winPatterns = [\n        [0, 1, 2], [3, 4, 5], [6, 7, 8], // lignes\n        [0, 3, 6], [1, 4, 7], [2, 5, 8], // colonnes\n        [0, 4, 8], [2, 4, 6]            // diagonales\n      ];\n\n      return winPatterns.some(pattern => {\n        return pattern.every(index => gameState[index] === currentPlayer);\n      });\n    };\n\n    const restartGame = () => {\n      currentPlayer = \"X\";\n      gameState = [\"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\", \"\"];\n      gameActive = true;\n      status.textContent = `Joueur ${currentPlayer} commence`;\n      winnerDisplay.textContent = \"\";\n      cells.forEach(cell => {\n        cell.textContent = \"\";\n        cell.classList.remove(\"x\", \"o\");\n      });\n    };\n\n    // Écouteurs d'événements\n    cells.forEach(cell => cell.addEventListener(\"click\", handleCellClick));\n    restartButton.addEventListener(\"click\", restartGame);\n  <\/script>\n<\/body>\n<\/html>\n",
   "note": "Le jeu marche vraiment : on joue à deux et le gagnant s'affiche."
  },
  {
   "groupe": "vue",
   "modele": "qwen3-vl-2b",
   "nom": "Qwen3 VL 2B",
   "titre": "un dessin",
   "demande": "Que vois-tu ?",
   "fichier": "flux-dragon.webp",
   "reponse": "Dans une chambre sombre et éclairée par des bougies, un petit animal bleu comme un chat ou un jeune dragon dort sur un vieux livre usé. Le texte écrit à l'encre cursive est visible sur le livre mais on ne peut pas lire son contenu. Les livres empilés autour créent une atmosphère de study ou de bibliothèque.",
   "note": "QUYN regarde l'image, puis une ZÉPHYR (LFM3 1.7B) écrit la phrase."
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
   "modele": "origine-zephyr",
   "nom": "ZÉPHYR 1 (actuel)",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "16.",
   "note": "Ta ZÉPHYR actuelle est minuscule : sans l'aide des outils du serveur, elle répond souvent à côté."
  },
  {
   "groupe": "texte",
   "modele": "luciole-1b",
   "nom": "Luciole 1B",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "Bien sûr ! Voici une explication simple et amusante pour un enfant de 8 ans :\n\n\n1. Ils commençaient par choisir un bon endroit : Un monastère (une abbaye) devait être près d'une rivière ou d'une forêt, car l'eau et la nourriture étaient faciles à trouver.\n\n2. Ils construisaient lentement, comme des arbres : Avec des pierres, du bois, des briques… Ils construisaient des murs, des toits, des cloîtres (des jardins) et des églises, un peu comme des maisons de géants !\n\n3. Les moines vivaient dans les bâtiments : Ils dormaient dans des cellules, mangeaient à la même table, et travaillaient dur (comme lire, prier, étudier ou faire des prières). Mais ils avaient aussi des jardins pour cultiver des légumes !\n\n4. Quand tout était fini, ils fêtaient la fin : Quand l'abbaye était belle et terminée, les moines célébraient avec des fêtes, des chants et des repas… comme un petit Noël ou un anniversaire géant ! 🎉\n\n\nEt voilà, un petit voyage dans le temps, avec des pierres, des moines et des prières ! 😊"
  },
  {
   "groupe": "texte",
   "modele": "gemma-3-1b",
   "nom": "Gemma 3 1B",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "Bonjour ! Je suis ZÉPHYR, l'IA du site NEXO. Voici comment les moines construisaient une abbaye :\n\n1.  Ils commenceraient par trouver un endroit idéal, souvent sur une colline ou près d'une rivière, pour avoir de l'eau et de la lumière.\n2.  Ensuite, ils construiraient des murs solides en pierre ou en brique pour protéger l'abbaye des intempéries et des animaux.\n3.  Ils construiraient ensuite des chambres, des dortoirs et des ateliers pour les moines et les autres personnes qui vivaient dans l'abbaye.\n4.  Enfin, ils décoreraient l'abbaye avec des fresques, des statues et des objets religieux pour créer un lieu sacré et accueillant pour Dieu."
  },
  {
   "groupe": "texte",
   "modele": "smollm3-3b",
   "nom": "SmolLM3 3B",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "Au Moyen Âge, les moines construisaient des abbayes en travaillant ensemble. Ils utilisaient des pierres et du bois pour bâtir les murs et les toits. Les moines étaient des artisans et des ingénieurs, ils savaient bien construire. Ils construisaient des églises, des salles et des jardins pour vivre et prier."
  },
  {
   "groupe": "texte",
   "modele": "gemma-4-e2b",
   "nom": "Gemma 4 E2B",
   "titre": "texte",
   "demande": "Explique à un enfant de 8 ans comment les moines construisaient une abbaye au Moyen Âge, en 4 phrases.",
   "reponse": "Imagine que les moines voulaient construire une grande maison pour vivre ensemble et prier, c'était leur abbaye. D'abord, ils choisissaient un bon endroit, souvent près d'une rivière ou dans une forêt calme. Ensuite, ils utilisaient des pierres, du bois et du mortier pour bâtir les murs solides de l'église et des dortoirs. Ils travaillaient ensemble, avec beaucoup de patience, pour que tout soit beau et solide. Ainsi, ils ont créé un lieu paisible pour étudier et prier."
  }
 ]
};
