# Musée de demain

Prototype de site pour le sujet national de la Nuit de l’Info 2026 : un musée imaginaire des réussites de l’Humanité.

## Lancer le prototype

Ouvrir `index.html` dans un navigateur. Le site est statique et n’a pas besoin d’installation ni de serveur.

## Pages

- **Accueil (`index.html`)** : carrousel et grand espace de fiches empilées. Glisser une carte à la souris ou au doigt; quand elle est sélectionnée, les flèches la déplacent aussi. Le bouton × la retire, « Tout réafficher » restaure les fiches retirées et « Mélanger » redistribue les fiches visibles. « Lire la fiche » ouvre son détail.
- **Visite (`visite.html`)** : plan 2D de musée défilant sans fin, composé principalement de couloirs en tapis rouge avec des croisements espacés et des murs en marbre. La vue reste centrée sur le visiteur; les murs et barrières bloquent le passage. Les objets muraux sont exposés sur des panneaux, les autres sur des socles, et les grandes pièces sont protégées par un périmètre. Les fiches présentent une illustration locale de chaque objet. Les flèches ou boutons directionnels servent à explorer; sélectionner un symbole ou s’en approcher puis appuyer sur Entrée ouvre sa fiche.

L’accueil contient 50 repères réels de 2006 à 2025, définis dans `app.js`. Des liens vers des sources officielles sont disponibles sur plusieurs fiches.
