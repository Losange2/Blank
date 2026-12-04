# Musée de demain

Prototype de musée numérique pour la Nuit de l’Info 2026. La collection présente 50 repères historiques de 2006 à 2025 et 7 projections imaginées jusqu’en 2046. Chaque projection est signalée comme telle dans le musée.

## Lancer le site

Sous Windows, double-cliquer sur `lancer-musee.bat` démarre le serveur PHP local et ouvre le musée; `lancer-whitejan.bat` ouvre directement le casino avec PHP. Ne pas ouvrir `whitejan.php` directement depuis l’explorateur : un navigateur ne peut pas exécuter PHP depuis un fichier local. Pour démarrer manuellement, lancer `php -S 127.0.0.1:8000` depuis ce dossier. La table de cartes de la visite ouvre WhiteJan avec la touche E.

Le labyrinthe des Portes charge Phaser depuis un CDN. Les images de certaines fiches sont chargées depuis Wikimedia lorsqu’une connexion Internet est disponible; une illustration locale s’affiche en secours.

## Projet principal

- **Accueil (`index.html`)** : mini-jeu de plateformes de Pingu, carrousel et fiches empilées, déplaçables à la souris, au doigt ou au clavier. Une fiche retirée peut être restaurée; « Mélanger » redistribue les fiches visibles.
- **Visite (`visite.html`)** : promenade au clavier dans un musée bouclé, avec couloirs, salles, objets, album et Pingu. Choisir un objet trace un itinéraire. Appuyer sur E près d’un objet ouvre sa fiche; la porte du casino ouvre le Laser Game et la table lance WhiteJan.
- **Labyrinthe calme (`labyrinthe.html`)** : visite séparée au clavier, accessible depuis le menu du Laser Game.

## Quêtes partenaires

Les quêtes sont facultatives par rapport au projet national. Dans ce dépôt, le labyrinthe des portes, le mini-jeu de plateformes Pingu, la quête de recherche d’objet pendant la visite, le casse-site, le casino et le composant Litha sont présents. Le casse-site vient de la branche `harlan`.

- **Labyrinthe des Portes (`labyrinthe-portes.html`)** : modes de jeu, portes à effets, score, chronomètre, pseudo et classement serveur avec secours local. Les règles et les effets sont décrits sur la page.
- **Loader Litha (`quetes/litha-loader/`)** : composant de chargement modal réutilisable, avec animation, arrêt JavaScript, progression optionnelle et réduction des animations. La démo locale est dans `quetes/litha-loader/index.html`.
- **Casse-site Capgemini (`casse-site.js`)** : casse-briques qui transforme les éléments visibles de la page en cibles. Le jeu est accessible depuis l’accueil et la visite.
- **Casino CGI — WhiteJan (`whitejan.php`)** : un seul jeu de cartes. L’algorithme compte les cartes encore possibles et calcule les probabilités présentées au joueur. Le solde est fictif et n’a aucune valeur monétaire.

Dans les jeux, chaque point marqué au Laser Game, au casse-site ou avec Pingu ajoute **1 € fictif** au portefeuille du même navigateur. Le solde de départ est de 1 000 € fictifs; WhiteJan utilise ensuite ce portefeuille commun pour les mises et gains. Les résultats restent locaux au navigateur et n’ont aucune valeur monétaire réelle.

Avant le dépôt, ajouter les liens de démonstration et du dépôt public exigés par les quêtes retenues. Pour Litha, publier le paquet npm et ajouter la vidéo de 60 secondes. Pour CGI, joindre le guide jury qui explique où trouver la table, comment jouer et comment fonctionne le calcul des probabilités.
