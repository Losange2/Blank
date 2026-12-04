(() => {
  'use strict';

  const suits = ['coeur', 'carreau', 'trefle', 'pique'];
  const suitNames = { coeur: 'cœur', carreau: 'carreau', trefle: 'trèfle', pique: 'pique' };
  const options = [
    ['superieure', 'Carte supérieure', (a, b) => b.value > a.value],
    ['inferieure', 'Carte inférieure', (a, b) => b.value < a.value],
    ['egalite_valeur', 'Même valeur', (a, b) => b.value === a.value],
    ['egalite_signe', 'Même symbole', (a, b) => b.suit === a.suit],
    ['egalite_couleur', 'Même valeur et couleur', (a, b) => b.value === a.value && cardColor(b.suit) === cardColor(a.suit)]
  ];
  const game = document.querySelector('#jeu');
  const wallet = window.MuseumWallet;
  let state = { phase: 'welcome' };
  const miniGamesKey = 'museum-whitejan-mini-games-v1';
  let memoryMiniGames = null;

  function cardColor(suit) { return suit === 'coeur' || suit === 'carreau' ? 'rouge' : 'noire'; }
  function makeDeck() {
    return suits.flatMap(suit => Array.from({ length: 13 }, (_, index) => ({ suit, value: index + 1 })));
  }
  function shuffle(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }
  function valueName(value) { return value === 1 ? 'as' : value === 11 ? 'valet' : value === 12 ? 'dame' : value === 13 ? 'roi' : String(value); }
  function cardMarkup(card, hidden = false) {
    if (hidden) return '<div class="dos-carte" role="img" aria-label="Carte cachée">?</div>';
    const alt = `${valueName(card.value)} de ${suitNames[card.suit]}`;
    return `<img src="images/cartes/${card.suit}-${card.value}.jpg" alt="${alt}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'carte-texte',textContent:'${alt}'}))">`;
  }
  function balance() { return wallet ? wallet.getBalance() : 1000; }
  function money(amount) { return `${Math.max(0, Math.round(amount)).toLocaleString('fr-FR')} €`; }
  function frame(content, inGame = false) {
    game.innerHTML = inGame
      ? `<section class="table-jeu"><div class="barre-solde"><strong>Solde fictif : ${money(balance())}</strong></div>${content}</section>`
      : `<section class="menu-jeu">${content}</section>`;
  }
  function start() { state = { phase: 'bet' }; render(); }
  function render() {
    const cash = balance();
    if (state.phase === 'welcome') {
      const recoveryLink = cash === 0 ? '<div class="actions"><button data-action="mini-games">Ouvrir les mini-jeux de secours</button></div>' : '';
      frame(`<p class="sous-titre">Prédisez la relation entre les deux cartes</p><p class="choix-info">Jeu de démonstration : le solde est fictif et n’a aucune valeur monétaire.</p><div class="actions"><button class="bouton-principal" data-action="start">Commencer la partie</button></div>${recoveryLink}`);
    } else if (state.phase === 'bet') {
      if (cash < 1) {
        frame(`<h2>Solde épuisé</h2><p class="choix-info">Les mini-jeux peuvent vous aider à regarnir votre solde fictif.</p><div class="actions"><button data-action="mini-games">Ouvrir les mini-jeux</button><button data-action="quit">Quitter</button></div>`, true);
        return;
      }
      const bets = [...new Set([1, 2.5, 5, 10].map(p => Math.max(1, Math.round(cash * p / 100))))].filter(n => n <= cash);
      frame(`<section class="selection-mise"><h2>Choisissez votre mise</h2><p>La mise sera retirée avant la révélation des cartes.</p><form class="form-jeu" data-form="bet"><fieldset><div class="mises">${bets.map((amount, i) => `<label><input type="radio" name="bet" value="${amount}" ${i === 0 ? 'checked' : ''}> ${money(amount)}</label>`).join('')}<label class="mise-all-in"><input type="radio" name="bet" value="${cash}"> All in · ${money(cash)}</label></div><div class="mise-custom"><label for="bet-custom">Autre mise</label><input id="bet-custom" name="custom" type="number" min="1" max="${cash}" step="1" placeholder="Montant"><span>€</span></div><div class="actions"><button type="submit">Valider la mise</button><button type="button" data-action="quit">Quitter</button></div></fieldset></form></section>`, true);
    } else if (state.phase === 'mini-games') {
      const session = getMiniGameSession();
      const played = session.played;
      const games = [
        ['coin', '◉', 'Pile ou face', 'Choisissez une face. Bonne réponse : +100 € fictifs.', '<button data-mini="coin" data-value="pile">Pile</button><button data-mini="coin" data-value="face">Face</button>'],
        ['dice', '⚂', 'Dé de la chance', 'Un 5 ou un 6 rapporte 150 €. Sinon, vous gagnez 50 €.', '<button data-mini="dice">Lancer le dé</button>'],
        ['chest', '◆', 'Coffre mystère', 'Ouvrez le coffre pour découvrir une récompense de 50 à 300 €.', '<button data-mini="chest">Ouvrir le coffre</button>']
      ];
      const cards = games.map(([id, icon, title, description, buttons]) => `<article class="mini-jeu"><div class="icone-mini" aria-hidden="true">${icon}</div><h3>${title}</h3><p>${description}</p><div class="actions">${played.includes(id) ? '<button disabled>Déjà joué</button>' : buttons}</div></article>`).join('');
      const canReturn = cash > 0;
      frame(`<h2 class="titre-mini-jeux">Atelier des mini-jeux</h2><p class="choix-info">Chaque jeu se joue une fois avant de revenir à WhiteJan. Les gains sont fictifs.</p>${state.message ? `<p class="resultat-mini gain" role="status">${state.message}</p>` : ''}<div class="grille-mini-jeux">${cards}</div><div class="actions retour-jeu"><button data-action="${canReturn ? 'return-game' : 'quit'}" ${canReturn ? '' : 'disabled'}>Revenir au jeu de cartes</button><button data-action="quit">Quitter</button></div>`, true);
    } else {
      const currentOptions = getOptions(state.visible);
      const choices = `<div class="choix-cartes">${currentOptions.map(option => `<button data-choice="${option.key}" ${option.count === 0 ? 'disabled' : ''}><strong>${option.label}</strong><span>${option.chance}% · x${option.multiplier.toFixed(2).replace('.', ',')}</span></button>`).join('')}</div>`;
      const cardRows = `<div class="mise-actuelle">Mise engagée : <strong>${money(state.bet)}</strong></div><div class="cartes-jeu"><article class="zone-carte"><h2>Carte visible</h2>${cardMarkup(state.visible)}</article><article class="zone-carte"><h2>Carte cachée</h2>${cardMarkup(state.hidden, !state.done)}</article></div>`;
      const result = state.done ? `<section class="resultat"><h2>${state.won ? 'Gagné !' : 'Perdu !'}</h2><p>${state.won ? `Gain : <strong>${money(state.payout)}</strong>` : `Mise perdue : <strong>${money(state.bet)}</strong>`}</p><p>Choix joué : <strong>${state.choiceLabel}</strong></p><div class="actions">${cash > 0 ? '<button data-action="next">Manche suivante</button>' : ''}<button data-action="quit">Quitter</button></div></section>` : `${choices}<p class="choix-info">Les probabilités sont calculées à partir des 51 cartes restantes. Le solde est fictif.</p>`;
      frame(`${cardRows}${result}`, true);
    }
    playSound(state.sound);
    state.sound = '';
  }
  function getOptions(visible) {
    const remaining = makeDeck().filter(c => c.suit !== visible.suit || c.value !== visible.value);
    return options.map(([key, label, predicate]) => {
      const count = remaining.filter(c => predicate(visible, c)).length;
      return { key, label, count, chance: Math.round(count / remaining.length * 100), multiplier: count ? Math.round((0.96 * remaining.length / count) * 100) / 100 : 0 };
    });
  }
  function deal(bet) {
    if (!Number.isSafeInteger(bet) || bet < 1 || bet > balance()) return;
    wallet?.setBalance(balance() - bet);
    const deck = shuffle(makeDeck());
    state = { phase: 'round', bet, visible: deck[0], hidden: deck[1], done: false, sound: 'mise' };
    render();
  }
  function choose(key) {
    if (state.done) return;
    const option = getOptions(state.visible).find(item => item.key === key);
    const predicate = options.find(item => item[0] === key)?.[2];
    if (!option || !predicate || option.count === 0) return;
    state.done = true;
    state.won = predicate(state.visible, state.hidden);
    state.choiceLabel = option.label;
    state.payout = state.won ? Math.round(state.bet * option.multiplier) : 0;
    if (state.won) wallet?.setBalance(balance() + state.payout);
    state.sound = state.won ? 'gain' : 'perte';
    render();
  }
  function getMiniGameSession() {
    try {
      const saved = JSON.parse(localStorage.getItem(miniGamesKey) || 'null');
      if (saved && saved.active === true && Array.isArray(saved.played)) return saved;
    } catch { /* Une session mémoire suffit si le stockage est indisponible. */ }
    if (memoryMiniGames?.active) return memoryMiniGames;
    const fresh = { active: true, played: [] };
    memoryMiniGames = fresh;
    try { localStorage.setItem(miniGamesKey, JSON.stringify(fresh)); } catch { /* Continuer sans sauvegarde. */ }
    return fresh;
  }
  function playMiniGame(id, guess) {
    const session = getMiniGameSession();
    if (session.played.includes(id)) return;
    let reward = 0;
    let message = '';
    if (id === 'coin') {
      const result = Math.random() < 0.5 ? 'pile' : 'face';
      const won = guess === result;
      reward = won ? 100 : 0;
      message = `Pile ou face : ${result}. ${won ? 'Bravo, vous gagnez 100 € fictifs !' : 'Pas de gain cette fois.'}`;
    } else if (id === 'dice') {
      const roll = 1 + Math.floor(Math.random() * 6);
      reward = roll >= 5 ? 150 : 50;
      message = `Dé : ${roll}. Vous gagnez ${reward} € fictifs.`;
    } else if (id === 'chest') {
      reward = [50, 100, 200, 300][Math.floor(Math.random() * 4)];
      message = `Coffre ouvert : vous trouvez ${reward} € fictifs !`;
    } else return;
    session.played.push(id);
    memoryMiniGames = session;
    try { localStorage.setItem(miniGamesKey, JSON.stringify(session)); } catch { /* Le portefeuille reste la source du solde. */ }
    if (reward > 0) wallet?.setBalance(balance() + reward);
    state.message = message;
    state.sound = reward ? 'gain' : 'perte';
    render();
  }
  game.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.action === 'start' || button.dataset.action === 'next') { state = { phase: 'bet' }; render(); }
    else if (button.dataset.action === 'quit') { state = { phase: 'welcome' }; render(); }
    else if (button.dataset.action === 'mini-games') { state = { phase: 'mini-games' }; getMiniGameSession(); render(); }
    else if (button.dataset.action === 'return-game') { try { localStorage.removeItem(miniGamesKey); } catch { /* Continuer sans stockage. */ } memoryMiniGames = null; state = { phase: 'bet' }; render(); }
    else if (button.dataset.choice) choose(button.dataset.choice);
    else if (button.dataset.mini) playMiniGame(button.dataset.mini, button.dataset.value);
  });
  game.addEventListener('submit', event => {
    if (event.target.dataset.form !== 'bet') return;
    event.preventDefault();
    const data = new FormData(event.target);
    const custom = String(data.get('custom') || '').trim();
    const bet = custom ? Number(custom) : Number(data.get('bet'));
    deal(bet);
  });

  let audio;
  function playSound(type) {
    if (!type) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const notes = type === 'mise' ? [900, 1350, 1800] : type === 'gain' ? [523, 659, 784, 1047] : [260, 180];
      notes.forEach((frequency, index) => {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        const startAt = audio.currentTime + index * 0.09;
        oscillator.type = type === 'perte' ? 'sawtooth' : 'triangle';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.06, startAt);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.24);
        oscillator.connect(gain); gain.connect(audio.destination);
        oscillator.start(startAt); oscillator.stop(startAt + 0.24);
      });
    } catch { /* Le jeu reste utilisable sans audio. */ }
  }
  render();
})();
