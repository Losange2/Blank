# Litha Coffee Loader

Composant sans dépendance pour afficher un chargement dans une fenêtre modale avec une machine à café dessinée en CSS.

## Démonstration

Ouvrir `index.html` dans un navigateur récent ou servir la racine du dépôt et ouvrir `/quetes/litha-loader/`. Les deux boutons doivent lancer le dialogue; si la modale native n’est pas disponible, le composant ouvre une fenêtre de secours. Le composant gère une durée inconnue et accepte une progression de 0 à 100 %.

## Utilisation

Inclure `litha-loader.css` dans la page, charger `litha-loader.js`, créer une instance, puis appeler `start()`, `setProgress(valeur)` et `stop()` selon l’état réel du chargement. Sans valeur de progression, le composant annonce un chargement indéterminé. Le script peut être utilisé directement dans une page HTML ou importé comme paquet CommonJS.

Inclure la feuille de style dans la page :

```html
<link rel="stylesheet" href="litha-loader.css">
<script src="litha-loader.js" defer></script>
```

Puis piloter le composant depuis JavaScript :

```js
const loader = new LithaLoader({
  title: 'Importation des données',
  description: 'Cette opération peut prendre quelques instants.',
});

loader.start();
// Quand le service fournit une progression : loader.setProgress(42)
// À la fin ou à l’annulation : loader.stop()
```

Le dialogue est natif et modal; ses boutons sont utilisables au clavier. Le composant expose un statut vocal, permet l’arrêt avec Échap et respecte `prefers-reduced-motion`.

## Publication

Le paquet est préparé dans `package.json`. Avant publication npm, choisir et vérifier un nom de paquet disponible, compléter les métadonnées et la licence de l’équipe, puis publier depuis ce dossier. Le lien de démonstration publique et la vidéo de présentation de 60 secondes restent à fournir par l’équipe.
