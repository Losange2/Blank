(() => {
  const excludedTags = new Set(['SCRIPT', 'STYLE', 'LINK', 'META', 'TITLE', 'NOSCRIPT', 'CANVAS']);
  const style = document.createElement('style');
  style.textContent = `
    .casse-site-launcher, .casse-site-stop { position: fixed; z-index: 1000; min-height: 44px; padding: 10px 15px; border: 1px solid #e6ad69; border-radius: 12px; color: #f3eadb; background: #17283b; box-shadow: 0 5px 20px #0005; font: 600 14px 'Segoe UI', sans-serif; cursor: pointer; }
    .casse-site-launcher { right: 16px; bottom: 16px; }
    .casse-site-stop { top: 14px; right: 14px; }
    .casse-site-launcher:focus-visible, .casse-site-stop:focus-visible { outline: 3px solid #83d2c2; outline-offset: 3px; }
    .casse-site-canvas { position: fixed; z-index: 999; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .casse-site-hud { position: fixed; z-index: 1000; top: 14px; left: 14px; display: flex; gap: 14px; padding: 10px 14px; border: 1px solid #ffffff35; border-radius: 12px; color: #f3eadb; background: #17283beF; box-shadow: 0 5px 20px #0004; font: 600 13px 'Segoe UI', sans-serif; }
    .casse-site-hud[hidden], .casse-site-stop[hidden], .casse-site-canvas[hidden], .casse-site-launcher[hidden] { display: none; }
    .casse-site-hud [data-casse-status] { color: #c9d8d7; font-weight: 400; }
    .casse-site-active [data-casse-target]:not([data-casse-broken]) { outline: 1px dashed #e6ad69a0; outline-offset: 2px; }
    [data-casse-broken] { animation: casse-site-shatter .2s ease-in forwards; pointer-events: none !important; }
    @keyframes casse-site-shatter { to { opacity: 0; transform: scale(.88) rotate(2deg); filter: blur(2px); } }
    @media (prefers-reduced-motion: reduce) { [data-casse-broken] { animation: none; opacity: 0; } }
    @media (max-width: 600px) { .casse-site-stop { top: 10px; right: 10px; min-height: 40px; padding: 8px 11px; font-size: 12px; } .casse-site-hud { top: 10px; left: 10px; gap: 8px; padding: 9px; font-size: 11px; } }
  `;
  document.head.append(style);

  const launcher = document.createElement('button');
  launcher.className = 'casse-site-launcher';
  launcher.type = 'button';
  launcher.textContent = 'Jouer au casse-site';
  launcher.setAttribute('aria-pressed', 'false');
  document.body.append(launcher);

  const hud = document.createElement('div');
  hud.className = 'casse-site-hud';
  hud.hidden = true;
  hud.innerHTML = '<span>Score : <b data-casse-score>0</b></span><span>Balles : <b data-casse-lives>3</b></span><span data-casse-status role="status" aria-live="polite">La page est en jeu.</span>';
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
  const brokenTargets = new WeakSet();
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
  ];
  const bonuses = [];
  let targets = [];
  let score = 0;
  let lives = 3;
  let paddle = { x: 0, y: 0, width: 112, height: 12 };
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
  let balls = [];
  let launched = true;
  let playing = false;
  let frame = 0;
  let previousTime = 0;
  let lastFocus = null;
  let currentDepth = null;

  function collectTargets() {
    return [...document.body.querySelectorAll('*')]
      .filter(element => !excludedTags.has(element.tagName) && !element.hidden && !element.hasAttribute('data-casse-broken'))
      .map(element => {
        const rect = element.getBoundingClientRect();
        let depth = 0;
        for (let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement) depth += 1;
        return { element, rect, depth };
      })
      .filter(({ rect }) => rect.width > 0 && rect.height > 0);
  }

  function allTargets() {
    return collectTargets().map(({ element }) => element);
  }

  function visibleTargets() {
    const remaining = collectTargets();
    if (!remaining.length) return [];
    const depth = Math.max(...remaining.map(target => target.depth));
    document.body.querySelectorAll('[data-casse-target]').forEach(element => element.removeAttribute('data-casse-target'));
    const level = remaining.filter(target => target.depth === depth).map(({ element }) => {
      element.setAttribute('data-casse-target', '');
      return element;
    });
    if (depth !== currentDepth) {
      status.textContent = currentDepth === null
        ? 'Premier niveau : les éléments les plus imbriqués sont cassables.'
        : 'Niveau suivant : les éléments parents deviennent cassables.';
      currentDepth = depth;
    }
    return level.filter(element => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    });
  }

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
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
    balls = [{ x: paddle.x, y: paddle.y - 14, radius: 8, vx: 4, vy: -5 }];
    launched = false;
  }

  function updateBall(ball, delta, now) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    ball.radius = now < giantUntil ? 14 : 8;
    const speedFactor = now < slowUntil ? .68 : 1;
    ball.x += ball.vx * delta * 60 * speedFactor;
    ball.y += ball.vy * delta * 60 * speedFactor;
    if (ball.x < ball.radius || ball.x > width - ball.radius) ball.vx *= -1;
    if (ball.y < 8 + ball.radius) ball.vy = Math.abs(ball.vy);

    if (ball.vy > 0 && ball.y + ball.radius >= paddle.y && ball.y - ball.radius <= paddle.y + paddle.height && Math.abs(ball.x - paddle.x) <= paddle.width / 2 + ball.radius) {
      const offset = (ball.x - paddle.x) / (paddle.width / 2);
      ball.vx = offset * 5;
      ball.vy = -Math.max(3.5, Math.sqrt(55 - ball.vx * ball.vx));
      ball.y = paddle.y - ball.radius;
    }

    for (const element of visibleTargets()) {
      const rect = element.getBoundingClientRect();
      const x = Math.max(rect.left, Math.min(ball.x, rect.right));
      const y = Math.max(rect.top, Math.min(ball.y, rect.bottom));
      const dx = ball.x - x;
      const dy = ball.y - y;
      if (dx * dx + dy * dy > ball.radius * ball.radius) continue;

      const impactX = rect.left + rect.width / 2;
      const impactY = rect.top + rect.height / 2;
      const nearby = targets
        .filter(candidate => candidate !== element && !candidate.hasAttribute('data-casse-broken'))
        .map(candidate => {
          const candidateRect = candidate.getBoundingClientRect();
          return { candidate, distance: Math.hypot(candidateRect.left + candidateRect.width / 2 - impactX, candidateRect.top + candidateRect.height / 2 - impactY) };
        })
        .filter(item => item.distance <= 200)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3)
        .map(item => item.candidate);
      nearby.unshift(element);
      nearby.forEach(target => {
        target.setAttribute('data-casse-broken', '');
        brokenTargets.add(target);
        window.setTimeout(() => target.remove(), 200);
      });
      score += nearby.length * 10 * (now < doubleUntil ? 2 : 1);
      scoreOutput.textContent = String(score);
      status.textContent = `${nearby.length} élément${nearby.length > 1 ? 's' : ''} cassé${nearby.length > 1 ? 's' : ''} par l’impact !`;
      if (Math.random() < (now < luckyUntil ? .45 : .2)) {
        const bonus = bonusTypes[Math.floor(Math.random() * bonusTypes.length)];
        bonuses.push({ ...bonus, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }
      if (now >= pierceUntil) {
        if (Math.abs(dx) > Math.abs(dy)) ball.vx *= -1;
        else ball.vy *= -1;
      }
      break;
    }
    return ball.y - ball.radius > height;
  }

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

  function draw() {
    if (!ctx) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    ctx.clearRect(0, 0, width, height);
    bonuses.forEach(bonus => {
      ctx.fillStyle = bonus.color;
      ctx.beginPath();
      ctx.roundRect(bonus.x - 12, bonus.y - 12, 24, 24, 8);
      ctx.fill();
      ctx.fillStyle = '#17283b';
      ctx.font = 'bold 15px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bonus.icon, bonus.x, bonus.y + 1);
    });
    ctx.fillStyle = '#e6ad69';
    ctx.beginPath();
    ctx.roundRect(paddle.x - paddle.width / 2, paddle.y, paddle.width, paddle.height, 6);
    ctx.fill();
    ctx.fillStyle = '#f3eadb';
    ctx.shadowColor = performance.now() < pierceUntil ? '#f2e89a' : '#83d2c2';
    ctx.shadowBlur = 16;
    balls.forEach(ball => {
      ball.radius = performance.now() < giantUntil ? 14 : 8;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;
  }

  function finish(title, text) {
    playing = false;
    status.textContent = `${title} ${text}`;
    draw();
  }

  function update(delta) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const step = 440 * delta;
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
    if (doubleUntil && now >= doubleUntil) {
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
    bonuses.forEach(bonus => { bonus.y += 145 * delta; });
    for (let index = bonuses.length - 1; index >= 0; index -= 1) {
      const bonus = bonuses[index];
      const catchRange = performance.now() < magnetUntil ? 90 : 12;
      if (bonus.y >= paddle.y - 12 && bonus.y <= paddle.y + paddle.height + 12 && Math.abs(bonus.x - paddle.x) <= paddle.width / 2 + catchRange) {
        bonuses.splice(index, 1);
        if (bonus.type === 'life') {
          lives += 1;
          livesOutput.textContent = String(lives);
          status.textContent = 'Bonus rare : une vie supplémentaire !';
        } else if (bonus.type === 'wide') {
          wideUntil = now + 8000;
          paddle.width = Math.min(width - 24, basePaddleWidth * paddleGrowth * 1.6);
          status.textContent = 'Bonus rare : raquette élargie pendant 8 secondes !';
        } else if (bonus.type === 'slow') {
          slowUntil = now + 8000;
          status.textContent = 'Bonus rare : balle ralentie pendant 8 secondes !';
        } else if (bonus.type === 'points') {
          score += 50 * (now < doubleUntil ? 2 : 1);
          scoreOutput.textContent = String(score);
          status.textContent = 'Bonus rare : 50 points !';
        } else if (bonus.type === 'double') {
          doubleUntil = now + 10000;
          status.textContent = 'Bonus rare : score doublé pendant 10 secondes !';
        } else if (bonus.type === 'shield') {
          hasShield = true;
          status.textContent = 'Bonus rare : bouclier prêt à sauver une balle perdue.';
        } else if (bonus.type === 'magnet') {
          magnetUntil = now + 10000;
          status.textContent = 'Bonus rare : aimant à bonus pendant 10 secondes !';
        } else if (bonus.type === 'pierce') {
          pierceUntil = now + 5000;
          status.textContent = 'Bonus rare : balle perforante pendant 5 secondes !';
        } else if (bonus.type === 'multiball') {
          const template = balls[0] || { x: paddle.x, y: paddle.y - 14, radius: 8, vx: 4, vy: -5 };
          while (balls.length < 6) {
            const direction = balls.length % 2 === 0 ? 1 : -1;
            balls.push({ ...template, vx: template.vx + direction * 2.4 });
          }
          launched = true;
          status.textContent = 'Bonus rare : plusieurs balles en jeu !';
        } else if (bonus.type === 'grow') {
          paddleGrowth = Math.min(2.2, paddleGrowth + .3);
          paddle.width = Math.min(width - 24, basePaddleWidth * paddleGrowth * (now < wideUntil ? 1.6 : 1));
          status.textContent = 'Bonus rare : ta raquette grandit pour le reste de la partie !';
        } else if (bonus.type === 'bomb') {
          const victims = visibleTargets().slice(0, 3);
          victims.forEach(element => {
            element.setAttribute('data-casse-broken', '');
            window.setTimeout(() => element.remove(), 200);
          });
          score += victims.length * 10 * (now < doubleUntil ? 2 : 1);
          scoreOutput.textContent = String(score);
          status.textContent = `Bonus rare : bombe ! ${victims.length} éléments du niveau sont cassés.`;
        } else if (bonus.type === 'giant') {
          giantUntil = now + 8000;
          status.textContent = 'Bonus rare : balle géante pendant 8 secondes !';
        } else if (bonus.type === 'points100') {
          score += 100 * (now < doubleUntil ? 2 : 1);
          scoreOutput.textContent = String(score);
          status.textContent = 'Bonus rare : 100 points !';
        } else if (bonus.type === 'lucky') {
          luckyUntil = now + 12000;
          status.textContent = 'Bonus rare : les drops sont plus fréquents pendant 12 secondes !';
        }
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
      if (hasShield) {
        hasShield = false;
        status.textContent = 'Le bouclier a empêché la perte d’une vie.';
      } else {
        lives -= 1;
        livesOutput.textContent = String(lives);
      }
      if (lives <= 0) {
        finish('Partie terminée.', `La page garde les dégâts. Score : ${score}.`);
        return;
      }
      resetBall();
    }
    if (allTargets().length === 0 && bonuses.length === 0) finish('Bravo !', `Toute la page est cassée. Score : ${score}.`);
    draw();
  }

  function tick(time) {
    if (!playing) return;
    const delta = Math.min((time - previousTime) / 1000 || 0, 1 / 30);
    previousTime = time;
    update(delta);
    if (playing) frame = requestAnimationFrame(tick);
  }

  function startGame() {
    score = 0;
    lives = 3;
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
    scoreOutput.textContent = '0';
    livesOutput.textContent = '3';
    status.textContent = '← → ou A / D · espace pour lancer · fais défiler la page pour trouver d’autres éléments.';
    paddle.x = window.innerWidth / 2;
    resizeCanvas();
    targets = visibleTargets();
    resetBall();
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

  function stopGame() {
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

  launcher.addEventListener('click', () => {
    lastFocus = document.activeElement;
    startGame();
  });
  stop.addEventListener('click', stopGame);
  window.addEventListener('resize', () => { if (playing) resizeCanvas(); });
  window.addEventListener('scroll', () => { if (playing) targets = visibleTargets(); }, { passive: true });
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
