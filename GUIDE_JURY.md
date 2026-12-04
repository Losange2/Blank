# Guide de visite pour le jury

## Démarrer le projet

Depuis la racine du dépôt, lancer `php -S 127.0.0.1:8000`, puis ouvrir <http://127.0.0.1:8000/>. Une connexion Internet est nécessaire pour charger Phaser et certaines images externes; les fiches disposent d’illustrations locales de secours.

## Projet principal : le musée

- Depuis l’accueil, ouvrir **Visiter le musée**.
- Se déplacer avec les flèches du clavier. Maintenir **Maj** pour sprinter; **E** sert à interagir à proximité.
- Sélectionner un objet dans la liste pour afficher le chemin qui y mène. Les objets trouvés rejoignent l’album.
- Les dates jusqu’en 2025 correspondent aux repères historiques de la collection. Les cartes de 2026 à 2046 portent la mention **Projection imaginée** : elles illustrent des possibilités, pas des faits établis.
- Dans le casino, s’approcher de l’unique table et appuyer sur **E** pour ouvrir WhiteJan. Le solde affiché est fictif et ne peut pas être converti en argent.
- Le portefeuille commence à **1 000 € fictifs**. Chaque point du Laser Game, du casse-site ou du mini-jeu Pingu ajoute **1 € fictif**; WhiteJan dépense et fait gagner le même solde dans ce navigateur.

## Quête 2 : Labyrinthe des Portes

Ouvrir <http://127.0.0.1:8000/labyrinthe-portes.html>, ou entrer dans le casino depuis la visite et appuyer sur **E** près de sa porte. Saisir un pseudo (14 caractères maximum) et choisir un mode. Les scores sont envoyés au classement partagé par le serveur PHP; un classement local sert de secours hors ligne. Le bouton « Retour au musée » ramène au casino.

**Commandes :** flèches, ZQSD ou WASD pour marcher; Espace ou clic pour tirer; P ou Échap pour mettre en pause; M pour couper ou rétablir le son.

**Modes :** Classique (150 secondes, 10 monstres), Chaos (90 secondes, 18 monstres et effets renouvelés rapidement), Sprint (franchir 20 portes le plus vite possible).

**Effets des portes :** le résultat est aléatoire et la couleur de la porte ne l’annonce pas. Les portes peuvent modifier le score ou le temps, inverser les commandes ou les points, téléporter le joueur, accélérer ou ralentir le déplacement, modifier les tirs, donner un bouclier ou un bonus, changer l’affichage ou déclencher une surprise sonore et visuelle. Les monstres et les murs peuvent aussi être affectés. Certaines portes accordent des points ou du temps; d’autres en retirent.

## Quête 1 : loader Litha

La démonstration locale se trouve dans `quetes/litha-loader/index.html`. Elle propose un chargement de durée inconnue et une progression simulée. Dans une intégration, appeler `start()`, puis `setProgress(valeur)` si le service fournit une progression, et `stop()` à la fin ou à l’annulation.

## Quête 3 : casse-site Capgemini

Depuis l’accueil ou la visite, appuyer sur **Jouer au casse-site**. Déplacer la raquette avec les flèches ou la souris; appuyer sur **Espace** ou cliquer pour lancer la balle. Les éléments visibles de la page deviennent des cibles, à casser par niveaux. **Échap** arrête la partie. Les bonus modifient la raquette, les balles ou le score; des paliers de score donnent des récompenses.

## Quête 4 : Pingu

Sur l’accueil, rejoindre le bac de fiches et démarrer la partie avec le bouton placé dans le bac. Pingu apparaît en bas à gauche; les fiches du musée servent de plateformes et restent déplaçables pendant la partie. Utiliser **← / →** ou **Q / D** (clavier AZERTY) pour se déplacer, puis **Espace** ou **↑** pour sauter. Sur téléphone, utiliser les boutons tactiles. Éviter les blocs de glace, prendre les trois poissons et rejoindre l’igloo. Chaque poisson rapporte 100 points; atteindre l’igloo après avoir tout récupéré ajoute 100 points. Le score devient le même montant en euros fictifs dans le portefeuille du navigateur.

La promenade du musée garde en plus la rencontre avec Pingu qui propose une recherche d’objet; cette interaction est indépendante du mini-jeu de la quête.

## Quête 5 : casino CGI

WhiteJan est l’unique jeu de cartes du casino. Le joueur choisit une mise virtuelle puis prédit la relation entre les cartes. L’algorithme examine les cartes restantes, calcule la probabilité de chaque choix et affiche le gain associé. Il s’agit d’une aide algorithmique transparente, sans modèle génératif ni appel à un service d’IA externe.

## Éléments à compléter avant un dépôt de quête

- Ajouter le lien de la démonstration hébergée et le lien Git de l’équipe.
- Vérifier les consignes de dépôt propres aux quêtes choisies.
- Publier le paquet npm Litha et préparer sa vidéo de présentation de 60 secondes si cette quête est choisie.
