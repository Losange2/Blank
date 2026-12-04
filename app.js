const museumObjects = [
  { id: 'goutte-claire', name: 'La goutte claire', year: '2041', category: 'Écologie', short: 'Un filtre portable qui transforme l’eau en source sûre.', description: 'Née d’un travail collectif entre ingénieurs et habitants, la goutte claire rend l’eau potable accessible dans les lieux isolés. Son filtre se répare avec des pièces simples et locales.', icon: '💧', color: 'water' },
  { id: 'banque-graines', name: 'La banque de graines', year: '2032', category: 'Biodiversité', short: 'Un patrimoine vivant partagé entre les régions.', description: 'Des communautés ont réuni des graines locales dans un réseau d’échange. Chaque jardin peut conserver, transmettre et faire pousser les variétés adaptées à son territoire.', icon: '🌱', color: 'seed' },
  { id: 'cerf-volant', name: 'Le cerf-volant solaire', year: '2028', category: 'Énergie', short: 'De l’électricité produite grâce aux vents d’altitude.', description: 'Léger et démontable, ce cerf-volant capte les vents réguliers en hauteur. Il complète les réseaux locaux et se replie lorsque la météo devient défavorable.', icon: '🪁', color: 'solar' },
  { id: 'radio-quartier', name: 'La radio de quartier', year: '2016', category: 'Communication', short: 'Un réseau local pour rapprocher les voisins.', description: 'Cette radio à faible consommation diffuse des informations pratiques et donne la parole aux habitants. Elle reste utile même lorsque les réseaux plus larges sont indisponibles.', icon: '📻', color: 'radio' },
  { id: 'boite-reparer', name: 'La boîte à réparer', year: '2037', category: 'Artisanat', short: 'Un atelier de réparation qui tient dans une boîte.', description: 'Un kit partagé rassemble outils, pièces courantes et guides illustrés. Il aide les écoles et les quartiers à prolonger la vie des objets du quotidien.', icon: '🧰', color: 'tool' },
  { id: 'prisme-dialogue', name: 'Le prisme de dialogue', year: '2044', category: 'Langues', short: 'Des langues qui se comprennent sans s’effacer.', description: 'Ce petit appareil aide deux personnes à se comprendre tout en préservant les expressions et les nuances de leurs langues. Il fonctionne aussi hors ligne.', icon: '🔎', color: 'prism' },
  { id: 'veilleur-marees', name: 'Le veilleur des marées', year: '2022', category: 'Océans', short: 'Un capteur citoyen pour observer le littoral.', description: 'Des capteurs ouverts mesurent les changements du rivage. Les données sont partagées avec les écoles, les associations et les équipes scientifiques locales.', icon: '🌊', color: 'ocean' },
  { id: 'carnet-vivant', name: 'Le carnet vivant', year: '2035', category: 'Éducation', short: 'Apprendre en explorant le monde autour de soi.', description: 'Ce carnet relie observations, expériences et récits. Il aide les élèves à apprendre dehors et à partager leurs découvertes avec leur classe.', icon: '📖', color: 'book' },
];

const slides = [
  { eyebrow: 'MUSÉE DU FUTUR · 2006—2046', title: 'Des objets.\nDes idées.\nUn avenir commun.', description: 'Découvrez les inventions et les histoires qui ont changé notre quotidien.', art: '✦' },
  { eyebrow: 'COLLECTIONS VIVANTES · 8 OBJETS', title: 'Chaque objet\nraconte une\nrencontre.', description: 'Des solutions imaginées ensemble, transmises de génération en génération.', art: '◈' },
  { eyebrow: 'VISITE LIBRE · À VOTRE RYTHME', title: 'Entrez dans\nles histoires\ndu musée.', description: 'Promenez-vous dans les salles et ouvrez les fiches des objets qui vous intriguent.', art: '⌖' },
];

const grid = document.querySelector('#object-grid');
const map = document.querySelector('#museum-map');
const visitor = document.querySelector('#map-visitor');
const markersRoot = document.querySelector('#map-markers');
const status = document.querySelector('#visit-status');
const detail = {
  title: document.querySelector('#detail-title'), meta: document.querySelector('#detail-meta'),
  art: document.querySelector('#detail-art'), description: document.querySelector('#detail-description'),
};

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function openObject(object) {
  if (detail.title) {
    detail.title.textContent = object.name;
    detail.meta.textContent = `${object.year} · ${object.category}`;
    detail.art.textContent = object.icon;
    detail.art.className = `detail-art art-${object.color}`;
    detail.description.textContent = object.description;
  }

  const dialog = document.querySelector('#object-dialog');
  document.querySelector('#dialog-meta').textContent = `${object.year} · ${object.category}`;
  document.querySelector('#dialog-art').textContent = object.icon;
  document.querySelector('#dialog-art').className = `dialog-art art-${object.color}`;
  document.querySelector('#dialog-title').textContent = object.name;
  document.querySelector('#dialog-description').textContent = object.description;
  if (!dialog.open) dialog.showModal();
}

let visibleObjectIds = new Set(museumObjects.map(object => object.id));
let highestCardLayer = 8;
const cardPositions = [[4, 8], [28, 22], [56, 6], [75, 29], [10, 50], [38, 45], [67, 55], [35, 8]];

function updateBoardStatus() {
  if (!grid) return;
  const count = grid.querySelectorAll('.object-card').length;
  document.querySelector('#board-status').textContent = `${count} fiche${count === 1 ? '' : 's'} visible${count === 1 ? '' : 's'} sur ${museumObjects.length}. Faites glisser les cartes, ou sélectionnez-en une et utilisez les flèches du clavier.`;
}

function placeCard(card, left, top) {
  const maxLeft = Math.max(0, 100 - (card.offsetWidth / grid.clientWidth) * 100);
  const maxTop = Math.max(0, 100 - (card.offsetHeight / grid.clientHeight) * 100);
  const x = Math.max(0, Math.min(left, maxLeft));
  const y = Math.max(0, Math.min(top, maxTop));
  card.dataset.left = String(x);
  card.dataset.top = String(y);
  card.style.left = `${x}%`;
  card.style.top = `${y}%`;
}

function enableCardMovement(card) {
  let drag = null;
  card.addEventListener('pointerdown', event => {
    if (event.target.closest('button')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const bounds = grid.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: Number(card.dataset.left), top: Number(card.dataset.top), width: bounds.width, height: bounds.height };
    card.setPointerCapture(event.pointerId);
    card.classList.add('is-dragging');
    card.style.zIndex = String(++highestCardLayer);
  });
  card.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const left = drag.left + ((event.clientX - drag.x) / drag.width) * 100;
    const top = drag.top + ((event.clientY - drag.y) / drag.height) * 100;
    placeCard(card, left, top);
  });
  const stopDrag = event => {
    if (!drag || drag.id !== event.pointerId) return;
    drag = null;
    card.classList.remove('is-dragging');
  };
  card.addEventListener('pointerup', stopDrag);
  card.addEventListener('pointercancel', stopDrag);
  card.addEventListener('keydown', event => {
    if (event.target !== card) return;
    const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
    if (directions[event.key]) {
      event.preventDefault();
      const stepX = (24 / grid.clientWidth) * 100;
      const stepY = (24 / grid.clientHeight) * 100;
      const [dx, dy] = directions[event.key];
      placeCard(card, Number(card.dataset.left) + dx * stepX, Number(card.dataset.top) + dy * stepY);
      card.style.zIndex = String(++highestCardLayer);
      updateBoardStatus();
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      card.querySelector('.card-remove-button').click();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.querySelector('.card-open-button').click();
    }
  });
}

function renderCards(objects) {
  if (!grid) return;
  grid.replaceChildren();
  highestCardLayer = 8;
  for (const [index, object] of objects.entries()) {
    const article = document.createElement('article');
    article.className = 'object-card';
    article.tabIndex = 0;
    article.setAttribute('aria-label', `Fiche déplaçable : ${object.name}. Utilisez les flèches pour la déplacer, Entrée pour lire sa fiche, Suppr pour la retirer.`);
    article.style.setProperty('--tilt', `${[-2.2, 1.4, -1.1, 2, .8, -1.7, 1.2, -2][index % 8]}deg`);
    article.style.zIndex = String(index + 1);
    const art = document.createElement('span');
    art.className = `object-art art-${object.color}`;
    const symbol = document.createElement('span');
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = object.icon;
    art.append(symbol);
    const body = document.createElement('span');
    body.className = 'object-card-body';
    const meta = document.createElement('span');
    meta.className = 'object-meta';
    meta.textContent = `${object.year} · ${object.category}`;
    const title = document.createElement('strong');
    title.className = 'object-card-title';
    title.textContent = object.name;
    const summary = document.createElement('span');
    summary.className = 'object-card-summary';
    summary.textContent = object.short;
    const actions = document.createElement('span');
    actions.className = 'card-actions';
    const openButton = document.createElement('button');
    openButton.className = 'card-open-button';
    openButton.type = 'button';
    openButton.textContent = 'Lire la fiche →';
    openButton.addEventListener('click', () => openObject(object));
    const removeButton = document.createElement('button');
    removeButton.className = 'card-remove-button';
    removeButton.type = 'button';
    removeButton.textContent = '×';
    removeButton.setAttribute('aria-label', `Retirer ${object.name} de la collection`);
    removeButton.addEventListener('click', () => {
      visibleObjectIds.delete(object.id);
      article.remove();
      updateBoardStatus();
    });
    actions.append(openButton);
    body.append(meta, title, summary);
    article.append(art, body, actions, removeButton);
    grid.append(article);
    const [left, top] = cardPositions[index % cardPositions.length];
    placeCard(article, left, top);
    enableCardMovement(article);
  }
  updateBoardStatus();
}

let slideIndex = 0;
function renderSlide() {
  const slide = slides[slideIndex];
  document.querySelector('#hero-eyebrow').textContent = slide.eyebrow;
  const title = document.querySelector('#hero-title');
  title.replaceChildren();
  slide.title.split('\n').forEach((line, index) => {
    if (index > 0) title.append(document.createElement('br'));
    const text = document.createTextNode(line);
    if (index === 2) {
      const emphasis = document.createElement('em');
      emphasis.append(text);
      title.append(emphasis);
    } else {
      title.append(text);
    }
  });
  document.querySelector('#hero-description').textContent = slide.description;
  document.querySelector('.hero-object span').textContent = slide.art;
  document.querySelector('#slide-count').textContent = `${String(slideIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  const dots = document.querySelector('#slide-dots');
  dots.replaceChildren();
  slides.forEach((item, index) => {
    const dot = document.createElement('button');
    dot.className = 'slide-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Afficher la diapositive ${index + 1}`);
    dot.setAttribute('aria-current', String(index === slideIndex));
    dot.addEventListener('click', () => { slideIndex = index; renderSlide(); });
    dots.append(dot);
  });
}

if (grid) {
  document.querySelector('#slide-prev').addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    renderSlide();
  });
  document.querySelector('#slide-next').addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % slides.length;
    renderSlide();
  });
  document.querySelector('#shuffle-items').addEventListener('click', () => renderCards(shuffle(museumObjects.filter(object => visibleObjectIds.has(object.id)))));
  document.querySelector('#restore-items').addEventListener('click', () => {
    visibleObjectIds = new Set(museumObjects.map(object => object.id));
    renderCards(shuffle(museumObjects));
  });
  renderSlide();
  renderCards(shuffle(museumObjects));
  window.addEventListener('resize', () => {
    grid.querySelectorAll('.object-card').forEach(card => placeCard(card, Number(card.dataset.left), Number(card.dataset.top)));
  });
}

const mapWidth = 23;
const mapHeight = 15;
const rooms = [
  { x: 1, y: 1, w: 6, h: 4 }, { x: 8, y: 1, w: 7, h: 4 }, { x: 17, y: 1, w: 5, h: 4 },
  { x: 1, y: 8, w: 6, h: 5 }, { x: 8, y: 8, w: 7, h: 5 }, { x: 17, y: 8, w: 5, h: 5 },
];
const hall = (x, y) => y >= 5 && y <= 7 && x >= 1 && x <= 21;
function isWalkable(x, y) {
  if (hall(x, y)) return true;
  return rooms.some(room => x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h);
}

const mapObjects = [
  { object: museumObjects[0], x: 4, y: 3 },
  { object: museumObjects[1], x: 11, y: 2 },
  { object: museumObjects[2], x: 19, y: 3 },
  { object: museumObjects[3], x: 3, y: 10 },
  { object: museumObjects[4], x: 11, y: 11 },
  { object: museumObjects[6], x: 19, y: 10 },
];
const roomLabels = [
  { label: 'Salle des inventions', x: 3, y: 2 }, { label: 'Galerie du vivant', x: 11, y: 2 },
  { label: 'Salle de demain', x: 19, y: 2 }, { label: 'Galerie des mémoires', x: 3, y: 9 },
  { label: 'Salle des énergies', x: 11, y: 9 }, { label: 'Galerie des océans', x: 19, y: 9 },
];
let player = { x: 2, y: 2 };

function positionStyle(x, y) {
  return `left:${((x + 0.5) / mapWidth) * 100}%;top:${((y + 0.5) / mapHeight) * 100}%`;
}

function drawMap() {
  map.querySelectorAll('.map-tile').forEach(tile => tile.remove());
  for (let y = 0; y < mapHeight; y += 1) {
    for (let x = 0; x < mapWidth; x += 1) {
      const tile = document.createElement('span');
      tile.className = `map-tile ${isWalkable(x, y) ? (hall(x, y) ? 'tile-hall' : 'tile-room') : 'tile-wall'}`;
      tile.style.gridArea = `${y + 1} / ${x + 1}`;
      tile.setAttribute('aria-hidden', 'true');
      map.prepend(tile);
    }
  }
  markersRoot.replaceChildren();
  mapObjects.forEach(({ object, x, y }) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = `map-object-marker art-${object.color}`;
    marker.style.cssText = positionStyle(x, y);
    marker.textContent = object.icon;
    marker.setAttribute('aria-label', `Consulter l’objet ${object.name}`);
    marker.title = object.name;
    marker.addEventListener('click', () => openObject(object));
    markersRoot.append(marker);
  });
  updatePlayer();
}

function adjacentObject() {
  return mapObjects.find(({ x, y }) => Math.abs(player.x - x) + Math.abs(player.y - y) <= 1);
}

function currentRoom() {
  const room = roomLabels.find(({ x, y }) => player.x >= x - 2 && player.x <= x + 2 && player.y >= y - 1 && player.y <= y + 2);
  return room?.label ?? 'Galerie centrale';
}

function updatePlayer(message) {
  visitor.style.cssText = positionStyle(player.x, player.y);
  const nearby = adjacentObject();
  if (message) status.textContent = message;
  else if (nearby) status.textContent = `${nearby.object.name} est tout près. Appuyez sur Entrée pour lire sa fiche.`;
  else status.textContent = `Vous vous promenez dans la ${currentRoom().toLowerCase()}.`;
}

function movePlayer(direction) {
  const delta = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[direction];
  if (!delta) return;
  const x = player.x + delta[0];
  const y = player.y + delta[1];
  if (!isWalkable(x, y)) {
    updatePlayer('Vous êtes au bord du plan. Continuez votre visite dans les salles.');
    return;
  }
  player = { x, y };
  updatePlayer();
}

if (map) {
  map.addEventListener('pointerdown', event => {
    if (!event.target.closest('button')) map.focus();
  });
  map.addEventListener('keydown', event => {
    if (event.target.closest('button') && event.key === 'Enter') return;
    const directions = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
    if (directions[event.key]) {
      event.preventDefault();
      movePlayer(directions[event.key]);
    } else if (event.key === 'Enter') {
      const nearby = adjacentObject();
      if (nearby) openObject(nearby.object);
      else status.textContent = 'Approchez-vous d’un symbole ✦ pour découvrir un objet.';
    }
  });
  document.querySelectorAll('[data-move]').forEach(button => {
    button.addEventListener('click', () => movePlayer(button.dataset.move));
  });
  drawMap();
}

document.querySelector('#dialog-done')?.addEventListener('click', () => document.querySelector('#object-dialog').close());
document.querySelector('#object-dialog')?.addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
