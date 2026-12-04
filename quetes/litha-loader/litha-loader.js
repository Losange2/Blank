const TEMPLATE = `
  <dialog class="litha-loader" aria-labelledby="litha-title" aria-describedby="litha-description">
    <div class="litha-loader__panel">
      <button class="litha-loader__close" type="button" aria-label="Arrêter le chargement">×</button>
      <p class="litha-loader__eyebrow">LITHA ESPRESSO</p>
      <h2 class="litha-loader__title" id="litha-title"></h2>
      <p class="litha-loader__description" id="litha-description"></p>
      <div class="litha-machine" role="img" aria-label="Machine à café Litha en préparation">
        <div class="litha-machine__body">
          <span class="litha-machine__brand">LITHA</span>
          <span class="litha-machine__screen" aria-hidden="true"></span>
          <span class="litha-machine__nozzle" aria-hidden="true"></span>
          <span class="litha-machine__drop" aria-hidden="true"></span>
        </div>
        <div class="litha-cup" aria-hidden="true"><span class="litha-cup__coffee"></span></div>
      </div>
      <progress class="litha-loader__progress" max="100" aria-label="Progression du chargement"></progress>
      <p class="litha-loader__status" role="status" aria-live="polite"></p>
      <button class="litha-loader__stop" type="button">Arrêter</button>
    </div>
  </dialog>`;

/** Loader réutilisable. Une progression inconnue est représentée sans pourcentage. */
class LithaLoader {
  constructor({ title = 'Un café se prépare', description = 'La préparation continue pendant le chargement.', onStop = null } = {}) {
    this.onStop = onStop;
    this.dialog = document.createElement('div');
    this.dialog.innerHTML = TEMPLATE;
    this.dialog = this.dialog.firstElementChild;
    this.titleElement = this.dialog.querySelector('.litha-loader__title');
    this.descriptionElement = this.dialog.querySelector('.litha-loader__description');
    this.progressElement = this.dialog.querySelector('.litha-loader__progress');
    this.statusElement = this.dialog.querySelector('.litha-loader__status');
    this.titleElement.textContent = title;
    this.descriptionElement.textContent = description;
    this.dialog.querySelectorAll('.litha-loader__close, .litha-loader__stop')
      .forEach(button => button.addEventListener('click', () => this.stop()));
    this.dialog.addEventListener('cancel', event => {
      event.preventDefault();
      this.stop();
    });
    this.dialog.addEventListener('close', () => {
      this.dialog.classList.remove('is-running');
      this.previousFocus?.focus();
    });
    document.body.append(this.dialog);
    this.setProgress(null);
  }

  start({ progress = null } = {}) {
    this.previousFocus = document.activeElement;
    if (!this.dialog.open) {
      if (typeof this.dialog.showModal === 'function') this.dialog.showModal();
      else {
        this.dialog.setAttribute('open', '');
        this.dialog.classList.add('is-fallback-open');
        this.dialog.querySelector('.litha-loader__close')?.focus();
      }
    }
    this.dialog.classList.add('is-running');
    this.setProgress(progress);
  }

  setProgress(value) {
    if (Number.isFinite(value)) {
      const progress = Math.max(0, Math.min(100, value));
      this.progressElement.value = progress;
      this.progressElement.setAttribute('aria-valuenow', String(Math.round(progress)));
      this.progressElement.removeAttribute('aria-valuetext');
      this.statusElement.textContent = `Chargement : ${Math.round(progress)} %`;
    } else {
      this.progressElement.removeAttribute('value');
      this.progressElement.removeAttribute('aria-valuenow');
      this.progressElement.setAttribute('aria-valuetext', 'Progression indéterminée');
      this.statusElement.textContent = 'Chargement en cours, durée inconnue…';
    }
  }

  stop() {
    if (this.dialog.open) {
      if (typeof this.dialog.close === 'function') this.dialog.close();
      else {
        this.dialog.removeAttribute('open');
        this.dialog.classList.remove('is-fallback-open');
        this.dialog.dispatchEvent(new Event('close'));
      }
    }
    this.onStop?.();
  }

  destroy() {
    this.stop();
    this.dialog.remove();
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports.LithaLoader = LithaLoader;
if (typeof window !== 'undefined') window.LithaLoader = LithaLoader;
