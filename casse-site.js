(() => {
  // Réglages du jeu, regroupés ici pour être faciles à modifier.
  const GAME = {
    startingLives: 3,
    maxBalls: 6,
    maxDevicePixelRatio: 2,
    framesPerSecond: 60,
    normalBallRadius: 8,
    giantBallRadius: 14,
    pointsPerElement: 10,
    bonusDropChance: 0.2,
    luckyDropChance: 0.45,
    luckyDuration: 12000,
    shortEffectDuration: 8000,
    piercingDuration: 5000,
    bonusFallSpeed: 145,
    hitGroupSize: 4,
    hitGroupRadius: 200,
    paddleSpeed: 440,
    widePaddleMultiplier: 1.6,
    scoreMultiplierDuration: 10000,
    magnetDuration: 10000,
    bonusBombTargets: 3,
    pointsBonusSmall: 50,
    pointsBonusLarge: 100,
    paddleGrowthStep: 0.3,
    maxPaddleGrowth: 2.2,
  };

  // Récompenses définitives pour la partie, déclenchées une seule fois.
  const SCORE_MILESTONES = [
    { score: 250, reward: 'life' },
    { score: 500, reward: 'paddle' },
    { score: 750, reward: 'ball' },
    { score: 1000, reward: 'doubleScore' },
  ];

  // Balises techniques exclues des cibles cassables.
  const excludedTags = new Set(['SCRIPT', 'STYLE', 'LINK', 'META', 'TITLE', 'NOSCRIPT', 'CANVAS']);
  // L'interface du jeu est créée ici ; son apparence est dans styles.css.
  const launcher = document.createElement('button');
  launcher.className = 'casse-site-launcher';
  launcher.type = 'button';
  launcher.textContent = 'Jouer au casse-site';
  launcher.setAttribute('aria-pressed', 'false');
  document.body.append(launcher);

  const hud = document.createElement('div');
  hud.className = 'casse-site-hud';
  hud.hidden = true;
  hud.innerHTML = `
    <span>Score : <b data-casse-score>0</b></span>
    <span>Balles : <b data-casse-lives>3</b></span>
    <span data-casse-status role="status" aria-live="polite">La page est en jeu.</span>
  `;
  document.body.append(hud);

  const stop = document.createElement('button');
  stop.className = 'casse-site-stop';
  stop.type = 'button';
  stop.textContent = 'Arrêter ×';
  stop.hidden = true;
  document.body.append(stop);

  const canvas = document.createElement('canvas');
  canvas.className = 'casse-site-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  const scoreOutput = hud.querySelector('[data-casse-score]');
  const livesOutput = hud.querySelector('[data-casse-lives]');
  const status = hud.querySelector('[data-casse-status]');
  const keys = new Set();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Pour ajouter un bonus, ajouter son symbole ici et son effet plus bas dans applyBonus.
  const bonusTypes = [
    { type: 'life', icon: '♥', color: '#e8818b' },
    { type: 'wide', icon: '↔', color: '#83d2c2' },
    { type: 'slow', icon: '❄', color: '#8bb7e8' },
    { type: 'points', icon: '+50', color: '#f0ce72' },
    { type: 'double', icon: '×2', color: '#d58be8' },
    { type: 'shield', icon: '◇', color: '#75c7e8' },
    { type: 'magnet', icon: '⊕', color: '#e99d66' },
    { type: 'pierce', icon: '⚡', color: '#f2e89a' },
    { type: 'multiball', icon: '●●', color: '#ff9c6e' },
    { type: 'grow', icon: '↔+', color: '#d99bde' },
    { type: 'bomb', icon: '✹', color: '#f07865' },
    { type: 'giant', icon: '●+', color: '#70d4bf' },
    { type: 'points100', icon: '+100', color: '#f3d16f' },
    { type: 'lucky', icon: '★', color: '#d1a3f2' },
    { type: 'all', icon: '✦', color: '#fff0a8' },
  ];
  const bonuses = [];
  // État de la partie et effets temporaires.
  let score = 0;
  let lives = GAME.startingLives;
  let paddle = { x: 0, y: 0, width: 112, height: 12, flashUntil: 0 };
  let basePaddleWidth = 112;
  let paddleGrowth = 1;
  let wideUntil = 0;
  let slowUntil = 0;
  let doubleUntil = 0;
  let magnetUntil = 0;
  let pierceUntil = 0;
  let giantUntil = 0;
  let luckyUntil = 0;
  let hasShield = false;
  let permanentDoubleScore = false;
  const reachedMilestones = new Set();
  let balls = [];
  let launched = true;
  let playing = false;
  let frame = 0;
  let previousTime = 0;
  let lastFocus = null;
  let currentDepth = null;
  let rewardPaid = false;

  // Les éléments sont cassés par profondeur : les enfants avant leurs parents.
  function collectRemainingTargets() {
    return [...document.body.querySelectorAll('*')]
      .filter(element => {
        // L'interface du jeu (lanceur, score, bouton d'arrêt) n'est jamais une cible.
        if (element.closest('.casse-site-launcher, .casse-site-hud, .casse-site-stop')) return false;
        if (excludedTags.has(element.tagName) || element.hidden || element.hasAttribute('data-casse-broken')) return false;
        // Une fiche ou un bouton est une brique unique : son contenu interne ne devient pas cible.
        return !element.parentElement?.closest('.object-card, button');
      })
      .map(element => {
        const rect = element.getBoundingClientRect();
        let depth = 0;
        for (let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement) depth += 1;
        return { element, rect, depth };
      })
      .filter(({ rect }) => rect.width > 0 && rect.height > 0);
  }

  function getRemainingTargets() {
    return collectRemainingTargets().map(({ element }) => element);
  }

  // Sélectionne les cibles du niveau le plus profond encore présent.
  function getCurrentLevelTargets() {
    // Un élément hors écran ne doit pas bloquer les cibles visibles du niveau.
    const remaining = collectRemainingTargets().filter(({ rect }) =>
      rect.bottom > 0 && rect.top < window.innerHeight &&
      rect.right > 0 && rect.left < window.innerWidth
    );
    if (!remaining.length) return [];
    // Une cible est cassable quand plus aucun de ses descendants visibles n'existe : enfants avant parents.
    const hasChild = new Set();
    remaining.forEach(({ element }) => {
      for (let parent = element.parentElement; parent && !hasChild.has(parent); parent = parent.parentElement) hasChild.add(parent);
    });
    document.body.querySelectorAll('[data-casse-target]').forEach(element => element.removeAttribute('data-casse-target'));
    const level = remaining.filter(({ element }) => !hasChild.has(element)).map(({ element }) => {
      element.setAttribute('data-casse-target', '');
      return element;
    });
    if (currentDepth === null) {
      status.textContent = 'Premier niveau : les éléments les plus imbriqués sont cassables.';
      currentDepth = 0;
    }
    return level;
  }

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, GAME.maxDevicePixelRatio);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    basePaddleWidth = Math.min(120, Math.max(82, window.innerWidth * .19));
    paddle.width = Math.min(window.innerWidth - 24, basePaddleWidth * paddleGrowth * (performance.now() < wideUntil ? 1.6 : 1));
    paddle.y = window.innerHeight - 48;
    paddle.x = Math.min(Math.max(paddle.x, paddle.width / 2), window.innerWidth - paddle.width / 2);
    draw();
  }

  function resetBall() {
    balls = [{ x: paddle.x, y: paddle.y - 14, radius: GAME.normalBallRadius, vx: 4, vy: -5, trail: [] }];
    launched = false;
  }

  function animateScore() {
    scoreOutput.classList.remove('casse-site-score-pop');
    void scoreOutput.offsetWidth;
    scoreOutput.classList.add('casse-site-score-pop');
  }

  function animateMilestone() {
    status.classList.remove('casse-site-milestone-pop');
    void status.offsetWidth;
    status.classList.add('casse-site-milestone-pop');
  }

  // Retire visuellement du jeu les éléments touchés, puis les enlève de la page.
  function removeElements(elements) {
    elements.forEach(element => {
      element.setAttribute('data-casse-broken', '');
      window.setTimeout(() => element.remove(), 200);
    });
  }

  function isScoreDoubled(now) {
    return permanentDoubleScore || now < doubleUntil;
  }

  function growPaddle() {
    paddleGrowth = Math.min(GAME.maxPaddleGrowth, paddleGrowth + GAME.paddleGrowthStep);
    const wideMultiplier = performance.now() < wideUntil ? GAME.widePaddleMultiplier : 1;
    paddle.width = Math.min(window.innerWidth - 24, basePaddleWidth * paddleGrowth * wideMultiplier);
  }

  function addOneBall() {
    if (balls.length >= GAME.maxBalls) return false;
    const template = balls[0] || { x: paddle.x, y: paddle.y - 14, radius: GAME.normalBallRadius, vx: 4, vy: -5 };
    const direction = balls.length % 2 === 0 ? 1 : -1;
    balls.push({ ...template, trail: [...(template.trail || [])], vx: template.vx + direction * 2.4 });
    launched = true;
    return true;
  }

  function fillWithBalls() {
    while (addOneBall()) {
      // Continue jusqu'au nombre maximum de balles.
    }
  }

  // Ajoute des points et distribue les paliers atteints.
  function awardPoints(basePoints, now) {
    score += basePoints * (isScoreDoubled(now) ? 2 : 1);
    scoreOutput.textContent = String(score);
    animateScore();

    const rewards = [];
    SCORE_MILESTONES.forEach(milestone => {
      if (score < milestone.score || reachedMilestones.has(milestone.score)) return;
      reachedMilestones.add(milestone.score);

      if (milestone.reward === 'life') {
        lives += 1;
        livesOutput.textContent = String(lives);
        rewards.push(`Palier ${milestone.score} : une vie supplémentaire.`);
      } else if (milestone.reward === 'paddle') {
        growPaddle();
        rewards.push(`Palier ${milestone.score} : raquette agrandie pour la partie.`);
      } else if (milestone.reward === 'ball') {
        if (addOneBall()) rewards.push(`Palier ${milestone.score} : une balle permanente en plus.`);
        else {
          lives += 1;
          livesOutput.textContent = String(lives);
          rewards.push(`Palier ${milestone.score} : une vie supplémentaire.`);
        }
      } else if (milestone.reward === 'doubleScore') {
        permanentDoubleScore = true;
        rewards.push(`Palier ${milestone.score} : score doublé jusqu'à la fin de la partie.`);
      }
    });

    if (rewards.length) animateMilestone();
    return rewards.join(' ');
  }

  // Un impact casse aussi quelques éléments voisins du même niveau.
  function breakNearbyTargets(hitElement, levelTargets, now) {
    const hitRect = hitElement.getBoundingClientRect();
    const hitX = hitRect.left + hitRect.width / 2;
    const hitY = hitRect.top + hitRect.height / 2;
    const neighbors = levelTargets
      .filter(element => element !== hitElement && !element.hasAttribute('data-casse-broken'))
      .map(element => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        return { element, distance: Math.hypot(centerX - hitX, centerY - hitY) };
      })
      .filter(item => item.distance <= GAME.hitGroupRadius)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, GAME.hitGroupSize - 1)
      .map(item => item.element);
    const broken = [hitElement, ...neighbors];

    removeElements(broken);
    const rewardMessage = awardPoints(broken.length * GAME.pointsPerElement, now);
    status.textContent = `${broken.length} élément${broken.length > 1 ? 's' : ''} cassé${broken.length > 1 ? 's' : ''} par l’impact ! ${rewardMessage}`.trim();

    const dropChance = now < luckyUntil ? GAME.luckyDropChance : GAME.bonusDropChance;
    if (Math.random() < dropChance) {
      const bonus = bonusTypes[Math.floor(Math.random() * bonusTypes.length)];
      bonuses.push({ ...bonus, x: hitX, y: hitY, phase: Math.random() * Math.PI * 2 });
    }
  }

  // Fait avancer une balle et gère ses rebonds sur la page et la raquette.
  function updateBall(ball, delta, now) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    ball.radius = now < giantUntil ? GAME.giantBallRadius : GAME.normalBallRadius;
    ball.trail ??= [];
    ball.trail.push({ x: ball.x, y: ball.y });
    if (ball.trail.length > 5) ball.trail.shift();
    const speedFactor = now < slowUntil ? .68 : 1;
    ball.x += ball.vx * delta * GAME.framesPerSecond * speedFactor;
    ball.y += ball.vy * delta * GAME.framesPerSecond * speedFactor;
    // On replace la balle dans la page pour éviter qu'elle reste coincée contre un bord.
    if (ball.x < ball.radius) { ball.x = ball.radius; ball.vx = Math.abs(ball.vx); }
    else if (ball.x > width - ball.radius) { ball.x = width - ball.radius; ball.vx = -Math.abs(ball.vx); }
    if (ball.y < 8 + ball.radius) ball.vy = Math.abs(ball.vy);

    if (ball.vy > 0 && ball.y + ball.radius >= paddle.y && ball.y - ball.radius <= paddle.y + paddle.height && Math.abs(ball.x - paddle.x) <= paddle.width / 2 + ball.radius) {
      const offset = (ball.x - paddle.x) / (paddle.width / 2);
      ball.vx = offset * 5;
      ball.vy = -Math.max(3.5, Math.sqrt(55 - ball.vx * ball.vx));
      ball.y = paddle.y - ball.radius;
      paddle.flashUntil = now + 150;
    }

    const targetsAtCurrentLevel = getCurrentLevelTargets();
    for (const element of targetsAtCurrentLevel) {
      const rect = element.getBoundingClientRect();
      const x = Math.max(rect.left, Math.min(ball.x, rect.right));
      const y = Math.max(rect.top, Math.min(ball.y, rect.bottom));
      const dx = ball.x - x;
      const dy = ball.y - y;
      if (dx * dx + dy * dy > ball.radius * ball.radius) continue;

      breakNearbyTargets(element, targetsAtCurrentLevel, now);
      if (now >= pierceUntil) {
        if (Math.abs(dx) > Math.abs(dy)) ball.vx *= -1;
        else ball.vy *= -1;
      }
      break;
    }
    return ball.y - ball.radius > height;
  }

  // Échange la trajectoire des balles qui se percutent.
  function resolveBallCollisions() {
    for (let firstIndex = 0; firstIndex < balls.length; firstIndex += 1) {
      for (let secondIndex = firstIndex + 1; secondIndex < balls.length; secondIndex += 1) {
        const first = balls[firstIndex];
        const second = balls[secondIndex];
        const dx = second.x - first.x;
        const dy = second.y - first.y;
        const distance = Math.hypot(dx, dy);
        const minimumDistance = first.radius + second.radius;
        if (distance >= minimumDistance) continue;

        const nx = distance === 0 ? 1 : dx / distance;
        const ny = distance === 0 ? 0 : dy / distance;
        const relativeVelocity = (second.vx - first.vx) * nx + (second.vy - first.vy) * ny;
        if (relativeVelocity < 0) {
          first.vx += relativeVelocity * nx;
          first.vy += relativeVelocity * ny;
          second.vx -= relativeVelocity * nx;
          second.vy -= relativeVelocity * ny;
        }

        const overlap = (minimumDistance - distance) / 2;
        first.x -= nx * overlap;
        first.y -= ny * overlap;
        second.x += nx * overlap;
        second.y += ny * overlap;
      }
    }
  }

  // Applique le bonus attrapé par la raquette.
  function applyBonus(bonus, now) {
    const width = window.innerWidth;

    switch (bonus.type) {
      case 'life':
        lives += 1;
        livesOutput.textContent = String(lives);
        status.textContent = 'Bonus rare : une vie supplémentaire !';
        break;
      case 'wide':
        wideUntil = now + GAME.shortEffectDuration;
        paddle.width = Math.min(width - 24, basePaddleWidth * paddleGrowth * GAME.widePaddleMultiplier);
        status.textContent = 'Bonus rare : raquette élargie pendant 8 secondes !';
        break;
      case 'slow':
        slowUntil = now + GAME.shortEffectDuration;
        status.textContent = 'Bonus rare : balle ralentie pendant 8 secondes !';
        break;
      case 'points':
      case 'points100': {
        const points = bonus.type === 'points' ? GAME.pointsBonusSmall : GAME.pointsBonusLarge;
        const rewardMessage = awardPoints(points, now);
        status.textContent = `Bonus rare : ${points} points ! ${rewardMessage}`.trim();
        break;
      }
      case 'double':
        doubleUntil = now + GAME.scoreMultiplierDuration;
        status.textContent = 'Bonus rare : score doublé pendant 10 secondes !';
        break;
      case 'shield':
        hasShield = true;
        status.textContent = 'Bonus rare : bouclier prêt à sauver une balle perdue.';
        break;
      case 'magnet':
        magnetUntil = now + GAME.magnetDuration;
        status.textContent = 'Bonus rare : aimant à bonus pendant 10 secondes !';
        break;
      case 'pierce':
        pierceUntil = now + GAME.piercingDuration;
        status.textContent = 'Bonus rare : balle perforante pendant 5 secondes !';
        break;
      case 'multiball': {
        fillWithBalls();
        status.textContent = 'Bonus rare : plusieurs balles en jeu !';
        break;
      }
      case 'grow':
        growPaddle();
        status.textContent = 'Bonus rare : ta raquette grandit pour le reste de la partie !';
        break;
      case 'bomb': {
        const victims = getCurrentLevelTargets().slice(0, GAME.bonusBombTargets);
        removeElements(victims);
        const rewardMessage = awardPoints(victims.length * GAME.pointsPerElement, now);
        status.textContent = `Bonus rare : bombe ! ${victims.length} éléments du niveau sont cassés. ${rewardMessage}`.trim();
        break;
      }
      case 'giant':
        giantUntil = now + GAME.shortEffectDuration;
        status.textContent = 'Bonus rare : balle géante pendant 8 secondes !';
        break;
      case 'lucky':
        luckyUntil = now + GAME.luckyDuration;
        status.textContent = 'Bonus rare : les drops sont plus fréquents pendant 12 secondes !';
        break;
      case 'all':
        bonusTypes
          .filter(effect => effect.type !== 'all')
          .forEach(effect => applyBonus(effect, now));
        status.textContent = 'Bonus ultime : tu as obtenu tous les bonus !';
        break;
    }
  }

  // Dessine la raquette, les balles et les bonus sur le canevas transparent.
  function draw() {
    if (!ctx) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    ctx.clearRect(0, 0, width, height);
    const now = performance.now();
    bonuses.forEach(bonus => {
      const bob = prefersReducedMotion ? 0 : Math.sin(now / 180 + bonus.phase) * 3;
      ctx.save();
      ctx.translate(bonus.x, bonus.y + bob);
      if (!prefersReducedMotion) ctx.rotate(Math.sin(now / 400 + bonus.phase) * .12);
      ctx.fillStyle = bonus.color;
      ctx.beginPath();
      ctx.roundRect(-12, -12, 24, 24, 8);
      ctx.fill();
      ctx.fillStyle = '#17283b';
      ctx.font = 'bold 15px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bonus.icon, 0, 1);
      ctx.restore();
    });
    ctx.fillStyle = now < paddle.flashUntil ? '#fff0bd' : '#e6ad69';
    ctx.beginPath();
    ctx.roundRect(paddle.x - paddle.width / 2, paddle.y, paddle.width, paddle.height, 6);
    ctx.fill();
    ctx.fillStyle = '#f3eadb';
    ctx.shadowColor = performance.now() < pierceUntil ? '#f2e89a' : '#83d2c2';
    ctx.shadowBlur = 16;
    balls.forEach(ball => {
      ball.radius = performance.now() < giantUntil ? GAME.giantBallRadius : GAME.normalBallRadius;
      if (!prefersReducedMotion) {
        ball.trail?.forEach((point, index) => {
          ctx.globalAlpha = (index + 1) / ball.trail.length * .22;
          ctx.beginPath();
          ctx.arc(point.x, point.y, ball.radius * .7, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;
  }

  function finish(title, text) {
    playing = false;
    const reward = rewardPaid ? 0 : (window.MuseumWallet?.creditScore(score) || 0);
    rewardPaid = true;
    status.textContent = `${title} ${text} Gain : ${reward} € fictifs (1 point = 1 €).`;
    draw();
  }

  // Met à jour les bonus, les balles, la raquette et le score à chaque image.
  function update(delta) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const step = GAME.paddleSpeed * delta;
    if (keys.has('arrowleft') || keys.has('a')) paddle.x -= step;
    if (keys.has('arrowright') || keys.has('d')) paddle.x += step;
    paddle.x = Math.max(paddle.width / 2, Math.min(width - paddle.width / 2, paddle.x));
    const now = performance.now();
    if (wideUntil && now >= wideUntil) {
      wideUntil = 0;
      paddle.width = Math.min(window.innerWidth - 24, basePaddleWidth * paddleGrowth);
      status.textContent = 'Le bonus raquette élargie est terminé.';
    }
    if (slowUntil && now >= slowUntil) {
      slowUntil = 0;
      status.textContent = 'Le bonus balle ralentie est terminé.';
    }
    if (!permanentDoubleScore && doubleUntil && now >= doubleUntil) {
      doubleUntil = 0;
      status.textContent = 'Le bonus score doublé est terminé.';
    }
    if (magnetUntil && now >= magnetUntil) {
      magnetUntil = 0;
      status.textContent = 'Le bonus aimant est terminé.';
    }
    if (pierceUntil && now >= pierceUntil) {
      pierceUntil = 0;
      status.textContent = 'Le bonus balle perforante est terminé.';
    }
    if (giantUntil && now >= giantUntil) {
      giantUntil = 0;
      status.textContent = 'Le bonus balle géante est terminé.';
    }
    if (luckyUntil && now >= luckyUntil) {
      luckyUntil = 0;
      status.textContent = 'Le bonus chance est terminé.';
    }
    bonuses.forEach(bonus => { bonus.y += GAME.bonusFallSpeed * delta; });
    for (let index = bonuses.length - 1; index >= 0; index -= 1) {
      const bonus = bonuses[index];
      const catchRange = performance.now() < magnetUntil ? 90 : 12;
      if (bonus.y >= paddle.y - 12 && bonus.y <= paddle.y + paddle.height + 12 && Math.abs(bonus.x - paddle.x) <= paddle.width / 2 + catchRange) {
        bonuses.splice(index, 1);
        applyBonus(bonus, now);
      } else if (bonus.y > height + 16) bonuses.splice(index, 1);
    }

    if (!launched) {
      balls[0].x = paddle.x;
      balls[0].y = paddle.y - 14;
      draw();
      return;
    }
    for (let index = balls.length - 1; index >= 0; index -= 1) {
      if (updateBall(balls[index], delta, now)) balls.splice(index, 1);
    }
    resolveBallCollisions();
    if (balls.length === 0) {
      const shielded = hasShield;
      if (shielded) {
        hasShield = false;
      } else {
        lives -= 1;
        livesOutput.textContent = String(lives);
      }
      if (lives <= 0) {
        finish('Partie terminée.', `La page garde les dégâts. Score : ${score}.`);
        return;
      }
      resetBall();
      status.textContent = shielded
        ? 'Le bouclier t’a sauvé : espace ou clic pour relancer.'
        : 'Balle perdue : espace ou clic pour relancer.';
    }
    if (getRemainingTargets().length === 0 && bonuses.length === 0) {
      finish('Bravo !', `Toute la page est cassée. Score : ${score}.`);
    }
    draw();
  }

  // Boucle d'animation appelée par le navigateur.
  function tick(time) {
    if (!playing) return;
    const delta = Math.min((time - previousTime) / 1000 || 0, 1 / 30);
    previousTime = time;
    update(delta);
    if (playing) frame = requestAnimationFrame(tick);
  }

  // Prépare une nouvelle partie sans recharger la page.
  function startGame() {
    // Les points du carrousel disparaissent ensemble dès le début du jeu.
    removeElements([...document.querySelectorAll('.slide-dot')]);
    score = 0;
    rewardPaid = false;
    lives = GAME.startingLives;
    currentDepth = null;
    bonuses.length = 0;
    wideUntil = 0;
    paddleGrowth = 1;
    slowUntil = 0;
    doubleUntil = 0;
    magnetUntil = 0;
    pierceUntil = 0;
    giantUntil = 0;
    luckyUntil = 0;
    hasShield = false;
    permanentDoubleScore = false;
    reachedMilestones.clear();
    scoreOutput.textContent = '0';
    livesOutput.textContent = String(GAME.startingLives);
    status.textContent = '← → déplacer · faire défiler pour continuer';
    paddle.x = window.innerWidth / 2;
    resizeCanvas();
    getCurrentLevelTargets();
    resetBall();
    launched = true;
    canvas.hidden = false;
    hud.hidden = false;
    stop.hidden = false;
    launcher.hidden = true;
    launcher.setAttribute('aria-pressed', 'true');
    document.body.classList.add('casse-site-active');
    playing = true;
    previousTime = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  // Arrête le jeu, mais conserve les éléments déjà cassés.
  function stopGame() {
    if (playing && !rewardPaid && score > 0) {
      const reward = window.MuseumWallet?.creditScore(score) || 0;
      rewardPaid = true;
      status.textContent = `Partie arrêtée. Gain : ${reward} € fictifs (1 point = 1 €).`;
    }
    playing = false;
    cancelAnimationFrame(frame);
    canvas.hidden = true;
    hud.hidden = true;
    stop.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute('aria-pressed', 'false');
    document.body.classList.remove('casse-site-active');
    document.body.querySelectorAll('[data-casse-target]').forEach(element => element.removeAttribute('data-casse-target'));
    lastFocus?.focus();
  }

  // Commandes clavier, souris et boutons de contrôle.
  launcher.addEventListener('click', () => {
    lastFocus = document.activeElement;
    startGame();
  });
  stop.addEventListener('click', stopGame);
  window.addEventListener('resize', () => { if (playing) resizeCanvas(); });
  window.addEventListener('scroll', () => {
    if (playing) getCurrentLevelTargets();
  }, { passive: true });
  window.addEventListener('keydown', event => {
    if (!playing) return;
    const key = event.key.toLowerCase();
    if (key === 'escape') { stopGame(); return; }
    if (['arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    if (key === ' ' && !launched) launched = true;
    keys.add(key);
  });
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  window.addEventListener('pointermove', event => {
    if (!playing || event.pointerType === 'touch') return;
    paddle.x = Math.max(paddle.width / 2, Math.min(window.innerWidth - paddle.width / 2, event.clientX));
    if (!launched) draw();
  }, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (playing && !launched && event.target !== stop && event.target !== launcher) launched = true;
  });
  document.addEventListener('click', event => {
    if (!playing || event.target === stop || event.target === launcher) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
})();
