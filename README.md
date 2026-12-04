# Musée de demain

Prototype de site pour le sujet national de la Nuit de l’Info 2026 : un musée imaginaire des réussites de l’Humanité.

## Lancer le prototype

Ouvrir `index.html` dans un navigateur. Le site est statique et n’a pas besoin d’installation ni de serveur.

## Pages

- **Labyrinthe des Portes (`labyrinthe-portes.html`)** : jeu à part entière avec modes, monstres et classement. Il est aussi accessible depuis la page du labyrinthe calme.

- **Labyrinthe (`labyrinthe.html`)** : entrée depuis la porte de la salle casino. Parcours le labyrinthe avec les flèches du clavier ou les commandes à l’écran, puis retourne au casino.

- **Accueil (`index.html`)** : carrousel et grand espace de fiches empilées. Glisser une carte à la souris ou au doigt; quand elle est sélectionnée, les flèches la déplacent aussi. Le bouton × la retire, « Tout réafficher » restaure les fiches retirées et « Mélanger » redistribue les fiches visibles. « Lire la fiche » ouvre son détail.
- **Visite (`visite.html`)** : plan vu du dessus avec un grand couloir en tapis rouge, des galeries latérales et des croisements. Le personnage marche en continu; la caméra rapprochée le garde au centre. Les objets sont accrochés aux murs des salles; les grandes pièces sont exposées au centre des croisements, avec deux cases libres de chaque côté et des barrières autour. Choisir un objet dans la liste trace un itinéraire lumineux jusqu’à lui, actualisé pendant le déplacement. Le bouton « Plein écran » agrandit la visite à la fenêtre du navigateur. Des cartes-indices révèlent aussi la direction d’un objet. Les murs et barrières bloquent le passage. Les fiches affichent les images libres disponibles sur Wikipédia/Wikimedia et indiquent leur source et leur licence; une illustration locale sert de secours. Maintenir les flèches ou les boutons directionnels permet d’explorer; s’approcher d’un objet puis appuyer sur Entrée ouvre sa fiche.

L’accueil contient 50 repères réels de 2006 à 2025, définis dans `app.js`. Des liens vers des sources officielles sont disponibles sur plusieurs fiches.
