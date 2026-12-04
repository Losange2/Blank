let progressTimer = null;
let finishTimer = null;
const status = document.querySelector('#demo-status');
if (!window.LithaLoader) {
  status.textContent = 'Le composant n’a pas pu être chargé. Vérifie que litha-loader.js est dans le même dossier que cette page.';
  throw new Error('LithaLoader est indisponible.');
}
const loader = new window.LithaLoader({
  title: 'Un café se prépare',
  description: 'La préparation continue pendant le chargement.',
  onStop: () => {
    window.clearInterval(progressTimer);
    window.clearTimeout(finishTimer);
    progressTimer = null;
    finishTimer = null;
    status.textContent = 'Chargement arrêté.';
  },
});

document.querySelector('#indeterminate').addEventListener('click', () => {
  window.clearInterval(progressTimer);
  window.clearTimeout(finishTimer);
  progressTimer = null;
  finishTimer = null;
  loader.start();
  status.textContent = 'Chargement indéterminé démarré.';
});

document.querySelector('#progress').addEventListener('click', () => {
  window.clearInterval(progressTimer);
  window.clearTimeout(finishTimer);
  finishTimer = null;
  loader.start({ progress: 0 });
  let value = 0;
  progressTimer = window.setInterval(() => {
    value = Math.min(100, value + 5);
    loader.setProgress(value);
    if (value === 100) {
      window.clearInterval(progressTimer);
      progressTimer = null;
      finishTimer = window.setTimeout(() => {
        loader.stop();
        status.textContent = 'Préparation terminée.';
      }, 700);
    }
  }, 350);
  status.textContent = 'Simulation de progression démarrée.';
});
