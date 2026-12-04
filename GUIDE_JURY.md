# Guide de visite pour le jury

## Démarrer le projet

Depuis la racine du dépôt, lancer `php -S 127.0.0.1:8000`, puis ouvrir <http://127.0.0.1:8000/>. Une connexion Internet est nécessaire pour charger Phaser et certaines images externes; les fiches disposent d’illustrations locales de secours.

## Projet principal : le musée

- Depuis l’accueil, ouvrir **Visiter le musée**.
- Se déplacer avec les flèches du clavier. Maintenir **Maj** pour sprinter; **E** sert à interagir à proximité.
- Sélectionner un objet dans la liste pour afficher le chemin qui y mène. Les objets trouvés rejoignent l’album.
- Les dates jusqu’en 2025 correspondent aux repères historiques de la collection. Les cartes de 2026 à 2046 portent la mention **Projection imaginée** : elles illustrent des possibilités, pas des faits établis.
- Dans le casino, s’approcher de l’unique table et appuyer sur **E** pour ouvrir WhiteJan. Le solde affiché est fictif et ne peut pas être converti en argent.

## Quête 2 : Labyrinthe des Portes

Ouvrir <http://127.0.0.1:8000/labyrinthe-portes.html>, saisir un pseudo (14 caractères maximum) et choisir un mode. Les classements sont enregistrés dans le navigateur utilisé.

**Commandes :** flèches, ZQSD ou WASD pour marcher; Espace ou clic pour tirer; P ou Échap pour mettre en pause; M pour couper ou rétablir le son.

**Modes :** Classique (150 secondes, 10 monstres), Chaos (90 secondes, 18 monstres et effets renouvelés rapidement), Sprint (franchir 20 portes le plus vite possible).

**Effets des portes :** le résultat est aléatoire et la couleur de la porte ne l’annonce pas. Les portes peuvent modifier le score ou le temps, inverser les commandes ou les points, téléporter le joueur, accélérer ou ralentir le déplacement, modifier les tirs, donner un bouclier ou un bonus, changer l’affichage ou déclencher une surprise sonore et visuelle. Les monstres et les murs peuvent aussi être affectés. Certaines portes accordent des points ou du temps; d’autres en retirent.

## Quête 4 : Pingu

Pendant la visite, approcher Pingu et appuyer sur **E**. Il confie une recherche d’objet; retrouver l’objet dans le musée et interagir avec sa fiche, puis revenir voir Pingu pour continuer. La progression et l’album sont sauvegardés dans le navigateur.

## Quête 5 : casino CGI

WhiteJan est l’unique jeu de cartes du casino. Le joueur choisit une mise virtuelle puis prédit la relation entre les cartes. L’algorithme examine les cartes restantes, calcule la probabilité de chaque choix et affiche le gain associé. Il s’agit d’une aide algorithmique transparente, sans modèle génératif ni appel à un service d’IA externe.

## Éléments à compléter avant un dépôt de quête

- Ajouter le lien de la démonstration hébergée et le lien Git de l’équipe.
- Vérifier les consignes de dépôt propres aux quêtes choisies.
- Le casse-site Capgemini est développé sur une autre branche selon l’équipe; cette version du dépôt ne le contient pas.
- Le loader café Litha n’est pas inclus dans cette version.
