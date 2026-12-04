(() => {
  const STORAGE_KEY = 'museum-virtual-wallet-v1';
  const STARTING_BALANCE = 1000;
  const MAX_SCORE_REWARD = 1_000_000;
  let memoryBalance = STARTING_BALANCE;

  function readBalance() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        localStorage.setItem(STORAGE_KEY, String(memoryBalance));
        return memoryBalance;
      }
      const saved = Number(raw);
      if (Number.isSafeInteger(saved) && saved >= 0) {
        memoryBalance = Math.min(10_000_000, saved);
        if (saved !== memoryBalance) localStorage.setItem(STORAGE_KEY, String(memoryBalance));
      }
      else localStorage.setItem(STORAGE_KEY, String(memoryBalance));
    } catch { /* Le portefeuille reste utilisable pendant cette page. */ }
    return memoryBalance;
  }

  function setBalance(value) {
    if (!Number.isSafeInteger(value) || value < 0) return readBalance();
    memoryBalance = Math.min(10_000_000, value);
    try { localStorage.setItem(STORAGE_KEY, String(memoryBalance)); } catch { /* Stockage indisponible : garder le solde en mémoire. */ }
    renderBalance();
    window.dispatchEvent(new CustomEvent('museumwalletchange', { detail: { balance: memoryBalance } }));
    return memoryBalance;
  }

  function creditScore(points) {
    const reward = Number.isFinite(points)
      ? Math.min(MAX_SCORE_REWARD, Math.max(0, Math.floor(points)))
      : 0;
    if (!reward) return 0;
    const credited = Math.min(reward, 10_000_000 - readBalance());
    if (credited > 0) setBalance(readBalance() + credited);
    return credited;
  }

  function renderBalance() {
    let badge = document.querySelector('#museum-wallet-balance');
    if (!badge) {
      badge = document.createElement('p');
      badge.id = 'museum-wallet-balance';
      badge.className = 'museum-wallet-balance';
      badge.setAttribute('role', 'status');
      badge.setAttribute('aria-live', 'polite');
      document.body.append(badge);
    }
    badge.textContent = `Solde fictif : ${readBalance().toLocaleString('fr-FR')} € · 1 point = 1 €`;
  }

  window.MuseumWallet = { getBalance: readBalance, setBalance, creditScore };
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) {
      readBalance();
      renderBalance();
    }
  });
  readBalance();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderBalance, { once: true });
  else renderBalance();
})();
