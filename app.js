const museumObjects = [
  { id: 'wii', name: 'Nintendo Wii', year: '2006', category: 'Jeu vidéo', short: 'Une console qui popularise le jeu par mouvement.', description: 'La Wii est lancée en 2006 avec des manettes capables de détecter les mouvements. Elle rend les jeux de salon accessibles à un public plus large.', icon: '🎮', color: 'book' },
  { id: 'twitter', name: 'Twitter', year: '2006', category: 'Culture numérique', short: 'Un réseau social construit autour de courts messages.', description: 'Le service de microblogging Twitter apparaît en 2006. Les messages courts deviennent un nouveau format de conversation et de diffusion en ligne.', icon: '🐦', color: 'ocean' },
  { id: 'iphone', name: 'Le premier iPhone', year: '2007', category: 'Téléphonie', short: 'Téléphone, musique et Internet réunis dans un écran tactile.', description: 'Présenté par Apple en janvier 2007, le premier iPhone combine téléphone, lecteur musical et navigation Internet dans un appareil à écran multipoint.', icon: '📱', color: 'prism' },
  { id: 'kindle', name: 'Amazon Kindle', year: '2007', category: 'Lecture numérique', short: 'Une liseuse pensée pour emporter une bibliothèque.', description: 'Le Kindle est commercialisé en 2007. La liseuse facilite l’achat et la lecture de livres numériques sur un appareil dédié.', icon: '📚', color: 'seed' },
  { id: 'hatsune-miku', name: 'Hatsune Miku', year: '2007', category: 'Culture numérique', short: 'Une chanteuse virtuelle et un logiciel musical ouvert aux créateurs.', description: 'Crypton Future Media lance le logiciel musical Hatsune Miku le 31 août 2007. Les utilisateurs peuvent saisir paroles et mélodies pour produire une voix chantée; le personnage devient aussi le point de rencontre d’une vaste création collective.', icon: '🎤', color: 'water', source: { label: 'Crypton Future Media, anniversaire officiel', url: 'https://piapro.net/miku20th/index_en.html' } },
  { id: 'android', name: 'Android', year: '2008', category: 'Logiciel', short: 'Un système mobile ouvert à de nombreux fabricants.', description: 'Android arrive sur le premier téléphone commercial équipé du système en 2008. Il contribue à faire émerger un vaste écosystème de téléphones et d’applications.', icon: '🤖', color: 'seed' },
  { id: 'spotify', name: 'Spotify', year: '2008', category: 'Musique', short: 'La musique en écoute à la demande sur Internet.', description: 'Spotify est lancé en Europe en 2008. Le service fait du streaming une nouvelle manière d’accéder à un catalogue musical.', icon: '🎧', color: 'water' },
  { id: 'app-store', name: 'L’App Store', year: '2008', category: 'Logiciel', short: 'Une boutique centralisée pour découvrir des applications.', description: 'Apple ouvre l’App Store en 2008 avec des applications téléchargeables sur iPhone et iPod touch.', icon: '▦', color: 'solar' },
  { id: 'lhc', name: 'Premier faisceau du LHC', year: '2008', category: 'Sciences', short: 'Le plus grand accélérateur de particules entre en service.', description: 'Le Grand collisionneur de hadrons du CERN fait circuler ses premiers faisceaux en septembre 2008, ouvrant une nouvelle étape dans l’étude des particules.', icon: '⚛️', color: 'prism' },
  { id: 'bitcoin', name: 'Le réseau Bitcoin', year: '2009', category: 'Informatique', short: 'Une monnaie numérique reposant sur une chaîne de blocs.', description: 'Le réseau Bitcoin démarre en janvier 2009 avec la création de son premier bloc. Il popularise l’usage d’une chaîne de blocs publique pour enregistrer des transactions.', icon: '₿', color: 'solar' },
  { id: 'minecraft', name: 'Minecraft', year: '2009', category: 'Jeu vidéo', short: 'Un monde de blocs à explorer et à construire.', description: 'La première version publique de Minecraft paraît en 2009. Le jeu transforme la construction libre et la créativité des joueurs en cœur de l’expérience.', icon: '🧱', color: 'seed' },
  { id: 'whatsapp', name: 'WhatsApp', year: '2009', category: 'Communication', short: 'La messagerie mobile pensée pour les smartphones.', description: 'WhatsApp est lancé en 2009 et fait de la messagerie sur téléphone une alternative simple aux SMS classiques.', icon: '💬', color: 'water' },
  { id: 'kickstarter', name: 'Kickstarter', year: '2009', category: 'Création collective', short: 'Le financement participatif pour donner vie à des projets.', description: 'La plateforme Kickstarter ouvre en 2009. Des créateurs peuvent présenter un projet et réunir le soutien financier de leur communauté.', icon: '🚀', color: 'radio' },
  { id: 'ipad', name: 'Le premier iPad', year: '2010', category: 'Informatique', short: 'Une tablette tactile entre le téléphone et l’ordinateur.', description: 'Apple présente le premier iPad en 2010. La tablette popularise un format d’ordinateur portable centré sur l’écran tactile.', icon: '▭', color: 'prism' },
  { id: 'instagram', name: 'Instagram', year: '2010', category: 'Culture numérique', short: 'Le partage de photos depuis un téléphone.', description: 'Instagram est lancé en 2010 comme application mobile de partage de photos. Les images deviennent un langage central des réseaux sociaux.', icon: '📷', color: 'radio' },
  { id: 'siri', name: 'Siri', year: '2011', category: 'Intelligence artificielle', short: 'Un assistant vocal intégré à un téléphone grand public.', description: 'Siri est intégré à l’iPhone 4S en 2011. L’assistant permet de demander des informations et d’effectuer certaines actions par la voix.', icon: '🗣️', color: 'prism' },
  { id: 'twitch', name: 'Twitch', year: '2011', category: 'Culture numérique', short: 'Le direct vidéo devient un lieu de jeu et de communauté.', description: 'Twitch apparaît en 2011 comme plateforme de diffusion en direct, notamment autour des jeux vidéo et de leurs communautés.', icon: '📺', color: 'book' },
  { id: 'curiosity', name: 'Curiosity sur Mars', year: '2012', category: 'Exploration spatiale', short: 'Un laboratoire mobile commence à explorer le cratère Gale.', description: 'Le rover Curiosity de la NASA atterrit sur Mars en août 2012. Il étudie les roches et l’environnement du cratère Gale pour comprendre l’histoire de la planète.', icon: '🚙', color: 'solar' },
  { id: 'raspberry-pi', name: 'Raspberry Pi', year: '2012', category: 'Informatique', short: 'Un petit ordinateur conçu pour apprendre à programmer.', description: 'Le premier Raspberry Pi est commercialisé en 2012. Son faible coût aide écoles, amateurs et makers à expérimenter avec l’informatique.', icon: '🟩', color: 'seed' },
  { id: 'crispr', name: 'CRISPR-Cas9', year: '2012', category: 'Biologie', short: 'Un nouvel outil pour modifier l’ADN avec précision.', description: 'Les travaux publiés en 2012 montrent comment CRISPR-Cas9 peut être guidé pour couper une séquence d’ADN. Cette technique ouvre une nouvelle voie à l’édition du génome.', icon: '🧬', color: 'water' },
  { id: 'tesla-model-s', name: 'Tesla Model S', year: '2012', category: 'Mobilité', short: 'Une voiture électrique conçue pour les longs trajets.', description: 'Les premières Model S sont livrées en 2012. La berline contribue à rendre visibles les voitures électriques à grande autonomie et les réseaux de recharge rapide.', icon: '🚘', color: 'radio' },
  { id: 'playstation-4', name: 'PlayStation 4', year: '2013', category: 'Jeu vidéo', short: 'Une nouvelle génération de console connectée.', description: 'Sony lance la PlayStation 4 en 2013. La console place les jeux en réseau, le partage de séquences et les services numériques au centre de l’expérience.', icon: '🎮', color: 'prism' },
  { id: 'black-lives-matter', name: 'Black Lives Matter', year: '2013', category: 'Mouvement social', short: 'Un mouvement international contre le racisme anti-Noir.', description: 'Le mot-dièse Black Lives Matter est créé en 2013 par Alicia Garza, Patrisse Cullors et Opal Tometi. Il devient le nom d’un mouvement social mobilisé contre les violences racistes.', icon: '✊🏿', color: 'radio' },
  { id: 'apple-watch', name: 'Apple Watch', year: '2015', category: 'Technologie portable', short: 'Une montre connectée tournée vers la santé et le quotidien.', description: 'Apple Watch arrive en 2015. La montre rassemble notifications, applications, suivi d’activité et fonctions de santé au poignet.', icon: '⌚', color: 'prism' },
  { id: 'discord', name: 'Discord', year: '2015', category: 'Communication', short: 'Des salons vocaux et textuels pour les communautés.', description: 'Discord est lancé en 2015. La plateforme réunit messages, voix et communautés dans des espaces organisés par thèmes.', icon: '🎙️', color: 'book' },
  { id: 'ligo', name: 'La première détection des ondes gravitationnelles', year: '2015', category: 'Sciences', short: 'Une nouvelle façon d’observer les événements cosmiques.', description: 'Les détecteurs LIGO enregistrent en septembre 2015 le signal GW150914, annoncé en 2016. Cette observation confirme directement la présence d’ondes gravitationnelles.', icon: '〰️', color: 'ocean' },
  { id: 'pokemon-go', name: 'Pokémon GO', year: '2016', category: 'Jeu vidéo', short: 'La réalité augmentée invite les joueurs à explorer leur quartier.', description: 'Pokémon GO sort en 2016. Le jeu mobile associe géolocalisation, marche et réalité augmentée pour faire apparaître des créatures dans des lieux réels.', icon: '📍', color: 'solar' },
  { id: 'alphago', name: 'AlphaGo', year: '2016', category: 'Intelligence artificielle', short: 'Une IA bat un champion du monde au jeu de go.', description: 'En mars 2016, AlphaGo de DeepMind remporte un match contre Lee Sedol, l’un des meilleurs joueurs de go au monde.', icon: '⚫', color: 'book' },
  { id: 'douyin', name: 'Douyin', year: '2016', category: 'Culture numérique', short: 'La vidéo courte devient un format social à part entière.', description: 'ByteDance lance Douyin en Chine en 2016. L’application contribue à populariser la création et le partage de courtes vidéos verticales.', icon: '🎵', color: 'radio' },
  { id: 'nintendo-switch', name: 'Nintendo Switch', year: '2017', category: 'Jeu vidéo', short: 'Une console qui passe du salon au mode portable.', description: 'Nintendo Switch sort en 2017. Son format hybride permet de jouer sur un téléviseur ou de poursuivre la partie en déplacement.', icon: '🕹️', color: 'coral' },
  { id: 'breath-of-the-wild', name: 'The Legend of Zelda: Breath of the Wild', year: '2017', category: 'Jeu vidéo', short: 'Un monde ouvert qui invite à l’exploration libre.', description: 'Breath of the Wild paraît en 2017. Son monde ouvert encourage les joueurs à choisir leur chemin et à résoudre les défis de multiples façons.', icon: '🗺️', color: 'seed' },
  { id: 'transformer-paper', name: '« Attention Is All You Need »', year: '2017', category: 'Intelligence artificielle', short: 'L’architecture Transformer change le traitement du langage.', description: 'L’article de recherche « Attention Is All You Need » introduit l’architecture Transformer en 2017. Elle devient une base importante des grands modèles de langage actuels.', icon: '🔤', color: 'prism' },
  { id: 'fortnite-battle-royale', name: 'Fortnite Battle Royale', year: '2017', category: 'Jeu vidéo', short: 'Un mode de jeu qui popularise le battle royale en ligne.', description: 'Le mode Battle Royale de Fortnite est lancé en 2017. Il rassemble de nombreux joueurs dans une partie où le dernier survivant l’emporte.', icon: '🏝️', color: 'ocean' },
  { id: 'falcon-heavy', name: 'Falcon Heavy', year: '2018', category: 'Exploration spatiale', short: 'Une fusée lourde réutilisable effectue son premier vol.', description: 'SpaceX réalise le premier vol de Falcon Heavy en février 2018. La fusée est conçue pour envoyer de lourdes charges en orbite et récupérer ses propulseurs latéraux.', icon: '🚀', color: 'solar' },
  { id: 'fridays-for-future', name: 'Fridays for Future', year: '2018', category: 'Mouvement social', short: 'Des jeunes se mobilisent pour l’action climatique.', description: 'Le mouvement Fridays for Future prend forme en 2018 autour des grèves scolaires pour le climat, puis se diffuse dans de nombreux pays.', icon: '🌍', color: 'seed' },
  { id: 'black-hole-image', name: 'La première image d’un trou noir', year: '2019', category: 'Sciences', short: 'Un réseau mondial de télescopes révèle le trou noir M87*.', description: 'En 2019, la collaboration Event Horizon Telescope publie la première image de l’ombre d’un trou noir, au centre de la galaxie M87.', icon: '🌌', color: 'book' },
  { id: 'genshin-impact', name: 'Genshin Impact', year: '2020', category: 'Culture numérique', short: 'Un jeu de rôle d’aventure en monde ouvert lancé mondialement.', description: 'HoYoverse lance Genshin Impact le 28 septembre 2020 sur plusieurs plateformes. Son univers, sa musique et ses mises à jour régulières en font une création culturelle numérique majeure de la décennie.', icon: '🗡️', color: 'solar', source: { label: 'HoYoverse, annonce officielle de lancement', url: 'https://genshin.hoyoverse.com/m/en/news/detail/5284' } },
  { id: 'animal-crossing-new-horizons', name: 'Animal Crossing: New Horizons', year: '2020', category: 'Jeu vidéo', short: 'Une île à aménager et à partager avec ses amis.', description: 'Animal Crossing: New Horizons sort en 2020. Les joueurs aménagent une île, développent leur village et visitent les créations des autres.', icon: '🏝️', color: 'seed' },
  { id: 'mrna-vaccine', name: 'Les premiers vaccins à ARN messager contre la COVID-19', year: '2020', category: 'Santé', short: 'Une nouvelle plateforme vaccinale est utilisée à grande échelle.', description: 'Les vaccins à ARN messager contre la COVID-19 sont autorisés et déployés à partir de décembre 2020. Ils montrent qu’une plateforme vaccinale conçue rapidement peut répondre à une urgence mondiale.', icon: '🧪', color: 'water' },
  { id: 'perseverance', name: 'Perseverance sur Mars', year: '2021', category: 'Exploration spatiale', short: 'Un rover recherche des traces d’anciennes conditions de vie.', description: 'Le rover Perseverance atterrit dans le cratère Jezero en février 2021. Il collecte des échantillons et étudie un ancien delta martien.', icon: '🛞', color: 'solar' },
  { id: 'ingenuity', name: 'Ingenuity, premier vol motorisé sur une autre planète', year: '2021', category: 'Exploration spatiale', short: 'Un petit hélicoptère s’élève dans l’atmosphère martienne.', description: 'Le 19 avril 2021, Ingenuity réalise le premier vol contrôlé et motorisé sur une autre planète, ouvrant une nouvelle possibilité d’exploration aérienne.', icon: '🚁', color: 'ocean' },
  { id: 'dalle', name: 'DALL·E', year: '2021', category: 'Intelligence artificielle', short: 'Un modèle d’IA produit des images à partir de descriptions.', description: 'OpenAI présente DALL·E en 2021, un système capable de créer des images à partir de descriptions textuelles.', icon: '🖼️', color: 'prism' },
  { id: 'jwst', name: 'Les premières images du télescope James-Webb', year: '2022', category: 'Exploration spatiale', short: 'Un nouveau regard infrarouge sur l’Univers lointain.', description: 'La NASA et ses partenaires dévoilent les premières images scientifiques du télescope James-Webb en juillet 2022, révélant des détails inédits de galaxies, nébuleuses et exoplanètes.', icon: '🔭', color: 'book' },
  { id: 'chatgpt', name: 'ChatGPT', year: '2022', category: 'Intelligence artificielle', short: 'Un assistant conversationnel d’IA devient accessible au public.', description: 'OpenAI met ChatGPT à disposition du public en novembre 2022. L’interface de conversation rend les grands modèles de langage directement utilisables par des millions de personnes.', icon: '💬', color: 'water' },
  { id: 'artemis-i', name: 'Artemis I', year: '2022', category: 'Exploration spatiale', short: 'Le premier vol intégré de la fusée SLS et du vaisseau Orion.', description: 'La mission sans équipage Artemis I décolle le 16 novembre 2022. Elle teste le système SLS-Orion lors d’un voyage autour de la Lune et ouvre la voie aux missions habitées suivantes.', icon: '🌙', color: 'book', source: { label: 'NASA, fiche officielle de la mission', url: 'https://www.nasa.gov/mission/artemis-I/' } },
  { id: 'dart', name: 'La mission DART', year: '2022', category: 'Exploration spatiale', short: 'La NASA modifie volontairement l’orbite d’un astéroïde.', description: 'En septembre 2022, la mission DART percute Dimorphos. Les observations confirment qu’un impacteur peut modifier l’orbite d’un petit astéroïde.', icon: '☄️', color: 'coral' },
  { id: 'casgevy', name: 'Casgevy, thérapie génique CRISPR', year: '2023', category: 'Santé', short: 'La première thérapie fondée sur CRISPR reçoit une autorisation.', description: 'En 2023, le Royaume-Uni autorise Casgevy pour traiter la drépanocytose. Cette thérapie utilise l’édition génétique CRISPR-Cas9 sur les cellules du patient.', icon: '🧬', color: 'seed' },
  { id: 'euclid', name: 'Le télescope spatial Euclid', year: '2023', category: 'Exploration spatiale', short: 'Une mission européenne cartographie l’Univers sombre.', description: 'L’Agence spatiale européenne lance Euclid en 2023. Le télescope observe des milliards de galaxies pour étudier l’expansion de l’Univers et la matière noire.', icon: '🌠', color: 'book' },
  { id: 'vision-pro', name: 'Apple Vision Pro', year: '2024', category: 'Réalité mixte', short: 'Un ordinateur spatial superpose interfaces numériques et monde réel.', description: 'Apple Vision Pro est commercialisé aux États-Unis en février 2024. Il introduit une interface spatiale contrôlée par le regard, les mains et la voix.', icon: '🥽', color: 'prism', source: { label: 'Apple, annonce officielle de disponibilité', url: 'https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/' } },
  { id: 'switch-2', name: 'Nintendo Switch 2', year: '2025', category: 'Jeu vidéo', short: 'Une nouvelle console hybride prolonge le jeu à la maison et en mobilité.', description: 'Nintendo Switch 2 est lancée le 5 juin 2025 avec un écran plus grand, de nouveaux contrôleurs et des fonctions de communication en ligne.', icon: '🎮', color: 'coral', source: { label: 'Nintendo, annonce officielle de lancement', url: 'https://www.nintendo.com/us/whatsnew/power-up-your-play-with-nintendo-switch-2-and-mario-kart-world-launching-today/' } },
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

const artworkPalettes = {
  water: ['#145b69', '#69c5bb'], seed: ['#514b36', '#ba945d'], solar: ['#354b65', '#e3a15e'],
  radio: ['#513e52', '#d08065'], tool: ['#554535', '#d0a15e'], prism: ['#304957', '#6dc2b2'],
  ocean: ['#23485a', '#51a2a4'], book: ['#3d4163', '#a28bac'], coral: ['#523d4a', '#df8069'],
};

function makeObjectImage(object, alt = object.name) {
  const [start, end] = artworkPalettes[object.color] || artworkPalettes.book;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="background" x2="1" y2="1">
          <stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/>
        </linearGradient>
        <radialGradient id="light">
          <stop stop-color="#fff" stop-opacity=".32"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#background)"/>
      <circle cx="320" cy="150" r="190" fill="url(#light)"/>
      <path d="M0 292Q160 250 320 292T640 292V360H0Z" fill="#10212b" fill-opacity=".32"/>
      <path d="M80 54h480M80 64h480" stroke="#fff" stroke-opacity=".12"/>
      <rect x="247" y="73" width="146" height="188" rx="34" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
      <text x="320" y="207" text-anchor="middle" font-size="96" font-family="Segoe UI Emoji, Apple Color Emoji, sans-serif">${object.icon}</text>
      <text x="320" y="326" text-anchor="middle" font-size="15" letter-spacing="5" fill="#fff" fill-opacity=".76" font-family="Segoe UI, sans-serif">COLLECTION · ${object.year}</text>
    </svg>`;
  const image = document.createElement('img');
  image.className = 'object-illustration';
  image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  image.alt = alt;
  image.loading = 'lazy';
  return image;
}

function setObjectArtwork(container, object, className) {
  container.className = className;
  container.replaceChildren(makeObjectImage(object));
}

function openObject(object) {
  if (detail.title) {
    detail.title.textContent = object.name;
    detail.meta.textContent = `${object.year} · ${object.category}`;
    setObjectArtwork(detail.art, object, `detail-art art-${object.color}`);
    detail.description.textContent = object.description;
  }

  const dialog = document.querySelector('#object-dialog');
  document.querySelector('#dialog-meta').textContent = `${object.year} · ${object.category}`;
  setObjectArtwork(document.querySelector('#dialog-art'), object, `dialog-art art-${object.color}`);
  document.querySelector('#dialog-title').textContent = object.name;
  document.querySelector('#dialog-description').textContent = object.description;
  const sourceWrap = document.querySelector('#dialog-source-wrap');
  const sourceLink = document.querySelector('#dialog-source');
  sourceWrap.hidden = !object.source;
  if (object.source) {
    sourceLink.href = object.source.url;
    sourceLink.textContent = object.source.label;
  } else {
    sourceLink.removeAttribute('href');
    sourceLink.textContent = '';
  }
  if (!dialog.open) dialog.showModal();
}

let visibleObjectIds = new Set(museumObjects.map(object => object.id));
let highestCardLayer = 8;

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
  highestCardLayer = objects.length;
  for (const [index, object] of objects.entries()) {
    const article = document.createElement('article');
    article.className = 'object-card';
    article.tabIndex = 0;
    article.setAttribute('aria-label', `Fiche déplaçable : ${object.name}. Utilisez les flèches pour la déplacer, Entrée pour lire sa fiche, Suppr pour la retirer.`);
    article.style.setProperty('--tilt', `${(Math.random() * 5 - 2.5).toFixed(1)}deg`);
    article.style.zIndex = String(index + 1);
    const art = document.createElement('span');
    art.className = `object-art art-${object.color}`;
    art.append(makeObjectImage(object, ''));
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
    placeCard(article, Math.random() * 100, Math.random() * 100);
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
const museumBlockWidth = 40;
const museumBlockHeight = 36;
const galleryNames = ['inventions', 'sciences', 'cultures', 'océans', 'idées', 'vivant', 'voyages', 'arts'];
const corridor = { firstColumn: 16, lastColumn: 23, firstCrossingRow: 17, lastCrossingRow: 19 };
const crossingCenterColumn = Math.floor((corridor.firstColumn + corridor.lastColumn) / 2);
const largeDisplayRadius = 2;
const positiveModulo = (value, divisor) => ((value % divisor) + divisor) % divisor;
const localRow = y => positiveModulo(y, museumBlockHeight);
const isCrossingRow = y => {
  const row = localRow(y);
  return row >= corridor.firstCrossingRow && row <= corridor.lastCrossingRow;
};
const wallMountedIds = new Set(['twitter', 'hatsune-miku', 'spotify', 'app-store', 'bitcoin', 'whatsapp', 'instagram', 'siri', 'twitch', 'black-lives-matter', 'discord', 'transformer-paper', 'fridays-for-future', 'black-hole-image', 'chatgpt', 'dalle']);
const largeDisplayIds = new Set(['lhc', 'tesla-model-s', 'curiosity', 'falcon-heavy', 'perseverance', 'ingenuity', 'jwst', 'artemis-i', 'dart', 'euclid']);
const displayCells = new Set();
const displayFootprints = new Set();
const barrierCells = new Set();

function isWalkable(x, y) {
  const column = positiveModulo(x, museumBlockWidth);
  const row = localRow(y);
  const isBlocked = displayCells.has(cellKey(x, y)) || displayFootprints.has(cellKey(x, y)) || barrierCells.has(cellKey(x, y));
  const isMainCorridor = column >= corridor.firstColumn && column <= corridor.lastColumn;
  const isCrossing = row >= corridor.firstCrossingRow && row <= corridor.lastCrossingRow;
  return !isBlocked && (isMainCorridor || isCrossing);
}
let player = { x: 20, y: 0 };

function cellKey(x, y) {
  return `${x},${y}`;
}

function createCrossingSlots() {
  const largeSlots = [];
  for (let blockX = -2; blockX <= 3; blockX += 1) {
    for (let blockY = -3; blockY <= 8; blockY += 1) {
      const x = blockX * museumBlockWidth + crossingCenterColumn;
      const y = blockY * museumBlockHeight + Math.floor((corridor.firstCrossingRow + corridor.lastCrossingRow) / 2);
      if (Math.abs(y) > 10) largeSlots.push({ x, y });
    }
  }
  return shuffle(largeSlots);
}

function createWallSlots() {
  const wallSlots = [];
  for (let blockX = -3; blockX <= 4; blockX += 1) {
    for (let blockY = -3; blockY <= 8; blockY += 1) {
      for (const x of [corridor.firstColumn, corridor.lastColumn]) {
        for (const row of [2, 7, 12, 24, 29, 34]) wallSlots.push({ x: blockX * museumBlockWidth + x, y: blockY * museumBlockHeight + row });
      }
    }
  }
  return shuffle(wallSlots);
}

function createWalkableSlots() {
  const slots = [];
  for (let y = player.y - 55; y < player.y + 195; y += 1) {
    for (let x = player.x - 100; x < player.x + 100; x += 1) {
      if (Math.abs(y - player.y) >= 3 && isWalkable(x, y)) slots.push({ x, y });
    }
  }
  return shuffle(slots);
}

function takeFreeSlot(slots, occupiedCells, clearance = 0) {
  const index = slots.findIndex(({ x, y }) => {
    if (!isWalkable(x, y)) return false;
    for (let offsetY = -clearance; offsetY <= clearance; offsetY += 1) {
      for (let offsetX = -clearance; offsetX <= clearance; offsetX += 1) {
        if (occupiedCells.has(cellKey(x + offsetX, y + offsetY))) return false;
      }
    }
    return true;
  });
  return index < 0 ? null : slots.splice(index, 1)[0];
}

function reserveLargeDisplay({ x, y }) {
  displayCells.add(cellKey(x, y));
  for (let offsetY = -largeDisplayRadius; offsetY <= largeDisplayRadius; offsetY += 1) {
    for (let offsetX = -largeDisplayRadius; offsetX <= largeDisplayRadius; offsetX += 1) {
      const key = cellKey(x + offsetX, y + offsetY);
      const isBarrier = Math.abs(offsetX) === largeDisplayRadius || Math.abs(offsetY) === largeDisplayRadius;
      if (isBarrier) barrierCells.add(key);
      else displayFootprints.add(key);
    }
  }
}

function createMapObjects() {
  const occupiedCells = new Set();
  const crossingSlots = createCrossingSlots();
  const wallSlots = createWallSlots();
  const walkableSlots = createWalkableSlots();

  return shuffle(museumObjects).map(object => {
    const displayType = largeDisplayIds.has(object.id) ? 'island' : wallMountedIds.has(object.id) ? 'wall' : 'plinth';
    const preferredSlots = displayType === 'island' ? crossingSlots : displayType === 'wall' ? wallSlots : walkableSlots;
    const clearance = displayType === 'island' ? largeDisplayRadius : 0;
    let slot = takeFreeSlot(preferredSlots, occupiedCells, clearance);
    let actualDisplayType = displayType;

    if (!slot) {
      slot = takeFreeSlot(walkableSlots, occupiedCells);
      actualDisplayType = 'plinth';
    }
    if (!slot) return null;

    occupiedCells.add(cellKey(slot.x, slot.y));
    if (actualDisplayType === 'island') reserveLargeDisplay(slot);
    return { object, ...slot, displayType: actualDisplayType };
  }).filter(Boolean);
}

const mapObjects = map ? createMapObjects() : [];

function positionStyle(x, y) {
  return `left:${((x + 0.5) / mapWidth) * 100}%;top:${((y + 0.5) / mapHeight) * 100}%`;
}

function getTileClass(x, y) {
  const key = cellKey(x, y);
  const column = positiveModulo(x, museumBlockWidth);
  if (barrierCells.has(key)) return 'tile-railing';
  if (displayCells.has(key)) return 'tile-plinth';
  if (displayFootprints.has(key)) return 'tile-display-space';
  if (!isWalkable(x, y)) return 'tile-wall';
  if (column >= corridor.firstColumn && column <= corridor.lastColumn && !isCrossingRow(y)) return 'tile-hall';
  return 'tile-carpet';
}

function drawMap() {
  map.querySelectorAll('.map-tile, .map-zone-label').forEach(tile => tile.remove());
  const firstWorldColumn = player.x - Math.floor(mapWidth / 2);
  const firstWorldRow = player.y - Math.floor(mapHeight / 2);
  for (let y = 0; y < mapHeight; y += 1) {
    const worldY = firstWorldRow + y;
    for (let x = 0; x < mapWidth; x += 1) {
      const worldX = firstWorldColumn + x;
      const tile = document.createElement('span');
      const walkable = isWalkable(worldX, worldY);
      const seam = walkable && (localRow(worldY) === corridor.firstCrossingRow - 1 || localRow(worldY) === corridor.lastCrossingRow + 1) ? ' tile-seam' : '';
      tile.className = `map-tile ${getTileClass(worldX, worldY)}${seam}`;
      tile.style.gridArea = `${y + 1} / ${x + 1}`;
      tile.setAttribute('aria-hidden', 'true');
      map.prepend(tile);
    }
  }
  for (let worldY = firstWorldRow; worldY < firstWorldRow + mapHeight; worldY += 1) {
    if (localRow(worldY) !== corridor.firstCrossingRow) continue;
    for (let worldX = firstWorldColumn; worldX < firstWorldColumn + mapWidth; worldX += 1) {
      const column = positiveModulo(worldX, museumBlockWidth);
      if (column !== crossingCenterColumn) continue;
      const sign = document.createElement('span');
      sign.className = 'map-zone-label';
      sign.style.cssText = positionStyle(worldX - firstWorldColumn, worldY - firstWorldRow);
      const roomIndex = positiveModulo(Math.floor(worldY / museumBlockHeight) + Math.floor(worldX / museumBlockWidth), galleryNames.length);
      sign.textContent = `CROISEMENT · ${galleryNames[roomIndex]}`;
      map.append(sign);
    }
  }
  markersRoot.replaceChildren();
  mapObjects.forEach(({ object, x, y, displayType }) => {
    const screenX = x - firstWorldColumn;
    const screenY = y - firstWorldRow;
    if (screenX < 0 || screenX >= mapWidth || screenY < 0 || screenY >= mapHeight) return;
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = `map-object-marker is-${displayType} art-${object.color}`;
    marker.style.cssText = positionStyle(screenX, screenY);
    marker.textContent = object.icon;
    const placement = displayType === 'wall' ? 'présenté sur un mur' : displayType === 'island' ? 'grande pièce exposée derrière une barrière' : 'présenté sur un socle';
    marker.setAttribute('aria-label', `Consulter ${object.name}, ${placement}`);
    marker.title = object.name;
    marker.addEventListener('click', () => openObject(object));
    markersRoot.append(marker);
  });
  updatePlayer();
}

function adjacentObject() {
  return mapObjects.find(({ x, y, displayType }) => Math.abs(player.x - x) + Math.abs(player.y - y) <= (displayType === 'island' ? 3 : 1));
}

function currentRoom() {
  const index = positiveModulo(Math.floor(player.y / museumBlockHeight), galleryNames.length);
  return isCrossingRow(player.y) ? `croisement ${galleryNames[index]}` : `allée ${galleryNames[index]}`;
}

function updatePlayer(message) {
  visitor.style.cssText = positionStyle(Math.floor(mapWidth / 2), Math.floor(mapHeight / 2));
  const nearby = adjacentObject();
  if (message) status.textContent = message;
  else if (nearby) status.textContent = `${nearby.object.name} est tout près. Appuyez sur Entrée pour lire sa fiche.`;
  else status.textContent = `Vous vous promenez dans la ${currentRoom()}. Le plan vous suit dans les salles et les galeries.`;
}

function movePlayer(direction) {
  const delta = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[direction];
  if (!delta) return;
  const x = player.x + delta[0];
  const y = player.y + delta[1];
  if (!isWalkable(x, y)) {
    updatePlayer('Un mur bloque le passage. Cherchez une ouverture ou revenez sur vos pas.');
    return;
  }
  player = { x, y };
  drawMap();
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
