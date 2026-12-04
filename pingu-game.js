(() => {
  const stage = document.querySelector('#object-grid');
  const startButton = document.querySelector('#pingu-start');
  if (!stage || !startButton) return;

  const status = document.querySelector('#pingu-status');
  const scoreOutput = document.querySelector('#pingu-score');
  const livesOutput = document.querySelector('#pingu-lives');
  const keys = new Set();
  const layer = document.createElement('div');
  layer.className = 'pingu-game-layer';
  layer.hidden = true;

  function makeActor(className, label, content) {
    const element = document.createElement('span');
    element.className = className;
    element.setAttribute('aria-label', label);
    element.textContent = content;
    layer.append(element);
    return element;
  }

  const playerElement = makeActor('pingu-player', 'Pingu', '\u{1F427}');
  const exit = makeActor('pingu-exit', 'Igloo, arrivée', '\u{1F3E0}');
  let platforms = [];
  let hazards = [];
  let fish = [];
  let width = 0;
  let height = 0;
  let jumpVelocity = 0;
  let animationFrame = 0;
  let previousTime = 0;
  let running = false;
  let jumpQueued = false;
  let score = 0;
  let lives = 3;
  let invulnerableUntil = 0;
  let rewardPaid = false;
  const player = { x: 24, y: 0, width: 42, height: 48, velocityY: 0, grounded: false };

  function readStageGeometry() {
    const collectedCount = fish.filter(item => item.collected).length;
    layer.querySelectorAll('.pingu-fish, .pingu-obstacle').forEach(element => element.remove());
    const bounds = stage.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const cards = [...stage.querySelectorAll('.object-card')].map(element => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left - bounds.left, right: rect.right - bounds.left, top: rect.top - bounds.top, height: rect.height, element };
    });
    const cardHeights = cards.map(card => card.height).sort((a, b) => a - b);
    const typicalCardHeight = cardHeights[Math.floor(cardHeights.length / 2)] || height * .25;
    jumpVelocity = Math.sqrt(2 * height * 4.8 * typicalCardHeight * 1.12);
    platforms = [{ left: 0, right: 88, top: height - 14 }, ...cards];

    const chooseCard = (ratio, excluded = new Set()) => cards
      .filter(card => !excluded.has(card.element))
      .sort((a, b) => Math.abs((a.left + a.right) / 2 - width * ratio) - Math.abs((b.left + b.right) / 2 - width * ratio))[0];
    const chosen = new Set();
    fish = [.22, .48, .74].map((ratio, index) => {
      const platform = chooseCard(ratio, chosen);
      if (platform) chosen.add(platform.element);
      const item = makeActor(`pingu-fish pingu-fish-${index + 1}`, 'Poisson à récupérer', '\u{1F41F}');
      const center = platform ? (platform.left + platform.right) / 2 : width * ratio;
      const top = platform ? Math.max(12, platform.top - 36) : height * .5;
      item.style.left = `${center - 18}px`;
      item.style.top = `${top}px`;
      const collected = index < collectedCount;
      item.hidden = collected;
      return { element: item, collected };
    });

    hazards = [.36, .63].map((ratio, index) => {
      const platform = chooseCard(ratio, chosen);
      if (platform) chosen.add(platform.element);
      const item = makeActor(`pingu-obstacle pingu-ice-${index + 1}`, 'Bloc de glace à éviter', '\u2744');
      const center = platform ? platform.left + (platform.right - platform.left) * .68 : width * ratio;
      const top = platform ? Math.max(10, platform.top - 43) : height * .55;
      item.style.left = `${center - 16}px`;
      item.style.top = `${top}px`;
      const rect = item.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      return { left: rect.left - stageRect.left, right: rect.right - stageRect.left, top: rect.top - stageRect.top, bottom: rect.bottom - stageRect.top };
    });

    const goalPlatform = chooseCard(.91, chosen) || cards.at(-1);
    const exitX = goalPlatform ? Math.min(width - 48, goalPlatform.right - 50) : width - 58;
    const exitY = goalPlatform ? Math.max(10, goalPlatform.top - 52) : height * .4;
    exit.style.left = `${Math.max(8, exitX)}px`;
    exit.style.top = `${exitY}px`;
  }

  function placePlayer() {
    player.y = height - 14 - player.height;
    playerElement.style.left = `${player.x}px`;
    playerElement.style.top = `${player.y}px`;
  }

  function refreshHud() {
    scoreOutput.textContent = `Poissons : ${fish.filter(item => item.collected).length} / ${fish.length} · Score : ${score}`;
    livesOutput.textContent = `Vies : ${lives}`;
  }

  function intersects(first, second) {
    return first.left < second.right && first.right > second.left
      && first.top < second.bottom && first.bottom > second.top;
  }

  function finishGame(won) {
    if (!running) return;
    running = false;
    cancelAnimationFrame(animationFrame);
    stage.classList.remove('pingu-game-active');
    playerElement.classList.remove('is-walking');
    const reward = rewardPaid ? 0 : (window.MuseumWallet?.creditScore(score) || 0);
    rewardPaid = true;
    startButton.textContent = won ? 'Rejouer avec Pingu' : 'Réessayer avec Pingu';
    status.textContent = won
      ? `Bravo ! Pingu a atteint l’igloo. Score : ${score}. Gain : ${reward} € fictifs.`
      : `Pingu a épuisé ses vies. Score conservé : ${score}. Gain : ${reward} € fictifs. Tu peux réessayer.`;
  }

  function loseLife(now) {
    if (now < invulnerableUntil) return;
    lives -= 1;
    invulnerableUntil = now + 1100;
    refreshHud();
    if (lives <= 0) {
      finishGame(false);
      return;
    }
    player.x = 24;
    player.velocityY = 0;
    placePlayer();
    playerElement.classList.add('is-hurt');
    window.setTimeout(() => playerElement.classList.remove('is-hurt'), 650);
    status.textContent = `Aïe, un bloc de glace ! Il reste ${lives} vie${lives > 1 ? 's' : ''}.`;
  }

  function update(time) {
    if (!running) return;
    const delta = Math.min((time - previousTime) / 1000 || 0, 1 / 30);
    previousTime = time;
    const direction = Number(keys.has('right')) - Number(keys.has('left'));
    const speed = width * .58;
    const previousBottom = player.y + player.height;
    player.x = Math.max(0, Math.min(width - player.width, player.x + direction * speed * delta));
    player.velocityY += height * 4.8 * delta;
    player.y += player.velocityY * delta;
    player.grounded = false;

    if (player.velocityY >= 0) {
      const landing = platforms
        // Plateformes à sens unique : Pingu traverse leur dessous en montant.
        .filter(platform => previousBottom <= platform.top
          && player.y + player.height >= platform.top
          && player.x + player.width - 6 > platform.left
          && player.x + 6 < platform.right)
        .sort((a, b) => a.top - b.top)[0];
      if (landing) {
        player.y = landing.top - player.height;
        player.velocityY = 0;
        player.grounded = true;
      }
    }

    if (jumpQueued && player.grounded) {
      player.velocityY = -jumpVelocity;
      player.grounded = false;
      jumpQueued = false;
    }

    const playerBox = { left: player.x + 6, right: player.x + player.width - 6, top: player.y + 4, bottom: player.y + player.height };
    let wasHit = false;
    if (time >= invulnerableUntil) {
      for (const hazard of hazards) {
        if (intersects(playerBox, hazard)) {
          loseLife(time);
          wasHit = true;
          break;
        }
      }
    }
    if (!running) return;
    if (wasHit) {
      animationFrame = requestAnimationFrame(update);
      return;
    }

    fish.forEach(item => {
      if (item.collected) return;
      const rect = item.element.getBoundingClientRect();
      const bounds = stage.getBoundingClientRect();
      const fishBox = { left: rect.left - bounds.left, right: rect.right - bounds.left, top: rect.top - bounds.top, bottom: rect.bottom - bounds.top };
      if (intersects(playerBox, fishBox)) {
        item.collected = true;
        item.element.hidden = true;
        score += 100;
        refreshHud();
        status.textContent = `Poisson récupéré ! ${fish.filter(entry => entry.collected).length} sur ${fish.length}.`;
      }
    });

    playerElement.style.left = `${player.x}px`;
    playerElement.style.top = `${player.y}px`;
    playerElement.classList.toggle('is-walking', direction !== 0 && player.grounded);
    playerElement.style.transform = direction < 0 ? 'scaleX(-1)' : 'scaleX(1)';

    const exitRect = exit.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const exitBox = { left: exitRect.left - stageRect.left, right: exitRect.right - stageRect.left, top: exitRect.top - stageRect.top, bottom: exitRect.bottom - stageRect.top };
    if (intersects(playerBox, exitBox)) {
      if (fish.every(item => item.collected)) {
        score += 100;
        refreshHud();
        finishGame(true);
        return;
      }
      status.textContent = 'L’igloo est là ! Récupère d’abord les trois poissons.';
    }
    if (player.y > height + 40) loseLife(time);
    if (running) animationFrame = requestAnimationFrame(update);
  }

  function startGame() {
    cancelAnimationFrame(animationFrame);
    if (layer.parentElement !== stage) stage.append(layer);
    layer.replaceChildren();
    layer.hidden = false;
    layer.append(playerElement, exit);
    readStageGeometry();
    if (!width || !height || !platforms.length) return;
    score = 0;
    lives = 3;
    invulnerableUntil = 0;
    rewardPaid = false;
    jumpQueued = false;
    keys.clear();
    fish.forEach(item => { item.collected = false; item.element.hidden = false; });
    player.x = 24;
    player.velocityY = 0;
    placePlayer();
    refreshHud();
    startButton.textContent = 'Recommencer';
    stage.classList.add('pingu-game-active');
    status.textContent = 'À toi ! Saute sur les fiches du musée, récupère les trois poissons et rejoins l’igloo.';
    running = true;
    previousTime = performance.now();
    stage.focus();
    animationFrame = requestAnimationFrame(update);
  }

  function setControl(control, pressed) {
    if (control === 'left' || control === 'right') {
      if (pressed) keys.add(control);
      else keys.delete(control);
    } else if (control === 'jump' && pressed) jumpQueued = true;
  }

  startButton.addEventListener('click', startGame);
  stage.addEventListener('museum:card-moved', event => {
    if (!running) return;
    const card = event.detail?.card;
    const platform = platforms.find(item => item.element === card);
    if (!platform || !card?.isConnected) return;
    const stageBounds = stage.getBoundingClientRect();
    const bounds = card.getBoundingClientRect();
    platform.left = bounds.left - stageBounds.left;
    platform.right = bounds.right - stageBounds.left;
    platform.top = bounds.top - stageBounds.top;
  });
  stage.addEventListener('museum:cards-rendered', () => {
    if (running) readStageGeometry();
  });
  stage.tabIndex = 0;
  stage.setAttribute('role', 'application');
  stage.setAttribute('aria-label', 'Jeu de plateformes sur les fiches du musée. Q et D ou les flèches pour bouger, Espace ou flèche haut pour sauter.');
  stage.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (event.target.closest('.object-card') && ['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ', 'spacebar', 'enter'].includes(key)) return;
    if (['arrowleft', 'q', 'arrowright', 'd', 'arrowup', 'z', ' ', 'spacebar'].includes(key)) event.preventDefault();
    if (key === 'arrowleft' || key === 'q') keys.add('left');
    if (key === 'arrowright' || key === 'd') keys.add('right');
    if (key === 'arrowup' || key === 'z' || key === ' ' || key === 'spacebar') jumpQueued = true;
  });
  window.addEventListener('keyup', event => {
    const key = event.key.toLowerCase();
    if (key === 'arrowleft' || key === 'q') keys.delete('left');
    if (key === 'arrowright' || key === 'd') keys.delete('right');
  });
  window.addEventListener('blur', () => keys.clear());
  document.querySelectorAll('[data-pingu-control]').forEach(button => {
    const control = button.dataset.pinguControl;
    button.addEventListener('pointerdown', event => { event.preventDefault(); setControl(control, true); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => button.addEventListener(type, () => setControl(control, false)));
  });

  window.addEventListener('resize', () => {
    if (!running) return;
    const oldWidth = width;
    const oldHeight = height;
    readStageGeometry();
    player.x = oldWidth ? player.x * width / oldWidth : player.x;
    player.y = oldHeight ? player.y * height / oldHeight : player.y;
    player.x = Math.max(0, Math.min(width - player.width, player.x));
    playerElement.style.left = `${player.x}px`;
    playerElement.style.top = `${player.y}px`;
  });
})();
