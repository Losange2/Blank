const museumObjects = [
  { id: 'wii', name: 'Nintendo Wii', year: '2006', category: 'Jeu vidéo', short: 'Une console qui popularise le jeu par mouvement.', description: 'La Wii est lancée en 2006 avec des manettes capables de détecter les mouvements. Elle rend les jeux de salon accessibles à un public plus large.', icon: '🎮', color: 'book' },
  { id: 'twitter', name: 'Twitter', year: '2006', category: 'Culture numérique', short: 'Un réseau social construit autour de courts messages.', description: 'Le service de microblogging Twitter apparaît en 2006. Les messages courts deviennent un nouveau format de conversation et de diffusion en ligne.', icon: '🐦', color: 'ocean' },
  { id: 'iphone', name: 'Le premier iPhone', year: '2007', category: 'Téléphonie', short: 'Téléphone, musique et Internet réunis dans un écran tactile.', description: 'Présenté par Apple en janvier 2007, le premier iPhone combine téléphone, lecteur musical et navigation Internet dans un appareil à écran multipoint.', icon: '📱', color: 'prism' },
  { id: 'kindle', name: 'Amazon Kindle', year: '2007', category: 'Lecture numérique', short: 'Une liseuse pensée pour emporter une bibliothèque.', description: 'Le Kindle est commercialisé en 2007. La liseuse facilite l’achat et la lecture de livres numériques sur un appareil dédié.', icon: '📚', color: 'seed' },
  { id: 'hatsune-miku', name: 'Hatsune Miku', year: '2007', category: 'Culture numérique', short: 'Une chanteuse virtuelle et un logiciel musical ouvert aux créateurs.', description: 'Crypton Future Media lance le logiciel musical Hatsune Miku le 31 août 2007. Les utilisateurs peuvent saisir paroles et mélodies pour produire une voix chantée; le personnage devient aussi le point de rencontre d’une vaste création collective.', icon: '🎤', color: 'water', imageUrl: 'https://piapro.net/intl/images/official_cos_miku.jpg', imageAlt: 'Illustration officielle de Hatsune Miku, costume original dessiné par KEI.', imageAttribution: 'Hatsune Miku by Crypton Future Media, Inc. 2007 · CC BY-NC 3.0', imageSourceUrl: 'https://piapro.net/intl/en_for_creators.html', source: { label: 'Crypton Future Media, anniversaire officiel', url: 'https://piapro.net/miku20th/index_en.html' } },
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
  { id: 'future-climate-network', name: 'Réseau citoyen d’alerte climatique', year: '2026', category: 'Climat', speculative: true, short: 'Des observations locales partagées aident les quartiers à se préparer.', description: 'Projection imaginée pour le musée, et non fait historique : des habitants, écoles et communes partagent des mesures locales pour mieux anticiper canicules, crues et sécheresses.', icon: '🌦️', color: 'ocean' },
  { id: 'future-reversible-buildings', name: 'Bâtiments réversibles', year: '2030', category: 'Architecture', speculative: true, short: 'Des bâtiments conçus pour être réparés, démontés et réutilisés.', description: 'Projection imaginée pour le musée, et non fait historique : les bâtiments sont conçus avec des matériaux réemployables et peuvent changer d’usage sans être démolis.', icon: '🏙️', color: 'seed' },
  { id: 'future-personal-medicine', name: 'Soins personnalisés accessibles', year: '2032', category: 'Santé', speculative: true, short: 'Des traitements adaptés aux patients deviennent plus accessibles.', description: 'Projection imaginée pour le musée, et non fait historique : des progrès en médecine personnalisée sont accompagnés de règles garantissant l’accès aux soins et la protection des données de santé.', icon: '🧬', color: 'water' },
  { id: 'future-reef-restoration', name: 'Restauration des récifs coralliens', year: '2035', category: 'Biodiversité', speculative: true, short: 'La recherche et les communautés restaurent des récifs fragilisés.', description: 'Projection imaginée pour le musée, et non fait historique : des équipes scientifiques et des communautés côtières associent observation, protection et restauration des récifs.', icon: '🪸', color: 'coral' },
  { id: 'future-renewable-storage', name: 'Réseau de stockage renouvelable', year: '2038', category: 'Énergie', speculative: true, short: 'Des solutions réparables stockent mieux l’énergie renouvelable.', description: 'Projection imaginée pour le musée, et non fait historique : des réseaux locaux combinent plusieurs formes de stockage, réparent leurs équipements et réutilisent leurs matériaux.', icon: '🔋', color: 'solar' },
  { id: 'future-moon-science', name: 'Laboratoire scientifique lunaire partagé', year: '2042', category: 'Exploration spatiale', speculative: true, short: 'Des équipes de plusieurs pays étudient la Lune ensemble.', description: 'Projection imaginée pour le musée, et non fait historique : un laboratoire lunaire partagé soutient la recherche scientifique et la coopération internationale.', icon: '🌙', color: 'prism' },
  { id: 'future-open-learning', name: 'Savoirs ouverts pour tous', year: '2046', category: 'Éducation', speculative: true, short: 'Des ressources scientifiques adaptées sont accessibles partout.', description: 'Projection imaginée pour le musée, et non fait historique : des bibliothèques de savoirs ouvertes, multilingues et accessibles permettent à chacun d’apprendre et de contribuer.', icon: '📚', color: 'book' },
];

function formatObjectMeta(object) {
  return object.speculative
    ? `${object.year} · Projection imaginée · ${object.category}`
    : `${object.year} · ${object.category}`;
}

const wikipediaPages = {
  wii: 'Wii', twitter: 'Twitter', iphone: 'IPhone (1st generation)', kindle: 'Amazon Kindle',
  'hatsune-miku': 'Hatsune Miku', android: 'Android (operating system)', spotify: 'Spotify',
  'app-store': 'App Store (Apple)', lhc: 'Large Hadron Collider', bitcoin: 'Bitcoin', minecraft: 'Minecraft',
  whatsapp: 'WhatsApp', kickstarter: 'Kickstarter', ipad: 'IPad (1st generation)', instagram: 'Instagram',
  siri: 'Siri (virtual assistant)', twitch: 'Twitch (service)', curiosity: 'Curiosity (rover)',
  'raspberry-pi': 'Raspberry Pi', crispr: 'CRISPR gene editing', 'tesla-model-s': 'Tesla Model S',
  'playstation-4': 'PlayStation 4', 'black-lives-matter': 'Black Lives Matter', 'apple-watch': 'Apple Watch',
  discord: 'Discord (software)', ligo: 'LIGO', 'pokemon-go': 'Pokémon Go', alphago: 'AlphaGo', douyin: 'Douyin',
  'nintendo-switch': 'Nintendo Switch', 'breath-of-the-wild': 'The Legend of Zelda: Breath of the Wild',
  'transformer-paper': 'Attention Is All You Need', 'fortnite-battle-royale': 'Fortnite Battle Royale',
  'falcon-heavy': 'Falcon Heavy', 'fridays-for-future': 'Fridays for Future',
  'black-hole-image': 'Event Horizon Telescope', 'genshin-impact': 'Genshin Impact',
  'animal-crossing-new-horizons': 'Animal Crossing: New Horizons', 'mrna-vaccine': 'COVID-19 vaccine',
  perseverance: 'Perseverance (rover)', ingenuity: 'Ingenuity (helicopter)', dalle: 'DALL-E',
  jwst: 'James Webb Space Telescope', chatgpt: 'ChatGPT', 'artemis-i': 'Artemis I',
  dart: 'Double Asteroid Redirection Test', casgevy: 'Exagamglogene autotemcel',
  euclid: 'Euclid (spacecraft)', 'vision-pro': 'Apple Vision Pro', 'switch-2': 'Nintendo Switch 2',
};

const slides = [
  { eyebrow: 'MUSÉE DU FUTUR · 2006—2046', title: 'Des objets.\nDes idées.\nUn avenir commun.', description: 'Découvrez les inventions et les histoires qui ont changé notre quotidien.', art: '✦' },
  { eyebrow: 'COLLECTIONS VIVANTES · 8 OBJETS', title: 'Chaque objet\nraconte une\nrencontre.', description: 'Des solutions imaginées ensemble, transmises de génération en génération.', art: '◈' },
  { eyebrow: 'VISITE LIBRE · À VOTRE RYTHME', title: 'Entrez dans\nles histoires\ndu musée.', description: 'Promenez-vous dans les salles et ouvrez les fiches des objets qui vous intriguent.', art: '⌖' },
];

const grid = document.querySelector('#object-grid');
const map = document.querySelector('#museum-map');
const mapWorld = document.querySelector('#map-world');
const visitLayout = document.querySelector('#visit-layout');
const fullscreenToggle = document.querySelector('#fullscreen-toggle');
const sprintToggle = document.querySelector('#sprint-toggle');
const visitor = document.querySelector('#map-visitor');
const markersRoot = document.querySelector('#map-markers');
let penguinMarker = null;
const status = document.querySelector('#visit-status');
const interactionPrompt = document.querySelector('#interaction-prompt');
const interactionPromptLabel = document.querySelector('#interaction-prompt-label');
const penguinDialogue = document.querySelector('#penguin-dialogue');
const routeTargetSelect = document.querySelector('#route-target');
const routeStartButton = document.querySelector('#route-start');
const routeClearButton = document.querySelector('#route-clear');
const routeStatus = document.querySelector('#route-status');
const routeHalo = document.querySelector('#route-halo');
const routePathLine = document.querySelector('#route-path');
const routeDestination = document.querySelector('#route-destination');
const hintDialog = document.querySelector('#hint-dialog');
const hintTargetSelect = document.querySelector('#hint-target');
const hintSubmit = document.querySelector('#hint-submit');
const detail = {
  title: document.querySelector('#detail-title'), meta: document.querySelector('#detail-meta'),
  art: document.querySelector('#detail-art'), description: document.querySelector('#detail-description'),
  imageCredit: document.querySelector('#detail-image-credit'),
};

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const albumStorageKey = 'museum-album-v1';
const questStorageKey = 'museum-quest4-v1';
const knownObjectIds = new Set(museumObjects.map(object => object.id));
function readStoredIds(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(stored) ? stored.filter(id => typeof id === 'string' && knownObjectIds.has(id)) : []);
  } catch { return new Set(); }
}
let discoveredObjectIds = readStoredIds(albumStorageKey);
function saveAlbum() {
  try { localStorage.setItem(albumStorageKey, JSON.stringify([...discoveredObjectIds])); } catch { /* Stockage indisponible : la visite continue. */ }
}
function renderAlbum() {
  const progress = document.querySelector('#album-progress');
  const albumGrid = document.querySelector('#album-grid');
  if (progress) progress.textContent = `${discoveredObjectIds.size} / ${museumObjects.length} objets découverts`;
  if (!albumGrid) return;
  albumGrid.replaceChildren();
  const collected = museumObjects.filter(object => discoveredObjectIds.has(object.id));
  if (!collected.length) {
    const empty = document.createElement('p');
    empty.className = 'album-empty';
    empty.textContent = 'Aucun objet pour le moment. Approche-toi d’une œuvre et appuie sur E pendant la visite.';
    albumGrid.append(empty);
    return;
  }
  collected.forEach(object => {
    const card = document.createElement('article');
    card.className = 'album-item';
    const art = document.createElement('div');
    art.className = `album-item-art art-${object.color}`;
    art.append(makeObjectImage(object));
    const title = document.createElement('h3');
    title.textContent = object.name;
    const meta = document.createElement('p');
    meta.textContent = formatObjectMeta(object);
    card.append(art, title, meta);
    albumGrid.append(card);
  });
}
renderAlbum();

let quest4State = { targetId: null, completed: 0 };
try {
  const savedQuest = JSON.parse(localStorage.getItem(questStorageKey) || 'null');
  if (savedQuest && typeof savedQuest === 'object') quest4State = {
    targetId: knownObjectIds.has(savedQuest.targetId) ? savedQuest.targetId : null,
    completed: Number.isSafeInteger(savedQuest.completed) && savedQuest.completed >= 0 ? savedQuest.completed : 0,
  };
} catch { /* Une sauvegarde absente ou invalide démarre une nouvelle quête. */ }
function saveQuest4() {
  try { localStorage.setItem(questStorageKey, JSON.stringify(quest4State)); } catch { /* Stockage indisponible : la quête reste jouable. */ }
}
function setQuestMessage(message) {
  const panel = document.querySelector('#quest4-status');
  if (panel) panel.textContent = message;
}

const artworkPalettes = {
  water: ['#145b69', '#69c5bb'], seed: ['#514b36', '#ba945d'], solar: ['#354b65', '#e3a15e'],
  radio: ['#513e52', '#d08065'], tool: ['#554535', '#d0a15e'], prism: ['#304957', '#6dc2b2'],
  ocean: ['#23485a', '#51a2a4'], book: ['#3d4163', '#a28bac'], coral: ['#523d4a', '#df8069'],
};

function makeObjectImage(object, alt = object.imageAlt || object.name) {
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
      <text x="320" y="326" text-anchor="middle" font-size="15" letter-spacing="5" fill="#fff" fill-opacity=".76" font-family="Segoe UI, sans-serif">${object.speculative ? 'PROJECTION' : 'COLLECTION'} · ${object.year}</text>
    </svg>`;
  const image = document.createElement('img');
  image.className = 'object-illustration';
  image.dataset.objectId = object.id;
  image.dataset.fallbackSrc = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  image.src = object.imageUrl || image.dataset.fallbackSrc;
  image.alt = alt;
  image.loading = 'lazy';
  image.addEventListener('error', () => {
    if (image.src !== image.dataset.fallbackSrc) image.src = image.dataset.fallbackSrc;
  });
  return image;
}

function setObjectArtwork(container, object, className) {
  container.className = className;
  container.replaceChildren(makeObjectImage(object));
}

function updateImageCredit(link, object) {
  if (!link) return;
  const wrapper = link.closest('.source-link-wrap') || link;
  wrapper.hidden = !object.imageSourceUrl;
  if (!object.imageSourceUrl) return;
  link.href = object.imageSourceUrl;
  link.textContent = object.imageAttribution || 'Voir la source et la licence';
  link.title = `Source de l’image de ${object.name}`;
}

function updateObjectImageDisplays() {
  document.querySelectorAll('.object-illustration').forEach(image => {
    const object = museumObjects.find(item => item.id === image.dataset.objectId);
    if (object?.imageUrl) image.src = object.imageUrl;
  });
  document.querySelectorAll('[data-image-credit]').forEach(link => {
    const object = museumObjects.find(item => item.id === link.dataset.imageCredit);
    if (object) updateImageCredit(link, object);
  });
  museumObjects.forEach(object => {
    const detailCredit = document.querySelector('#detail-image-credit');
    const dialogCredit = document.querySelector('#dialog-image-credit');
    if (detail.title?.textContent === object.name && detailCredit) updateImageCredit(detailCredit, object);
    if (document.querySelector('#dialog-title')?.textContent === object.name && dialogCredit) updateImageCredit(dialogCredit, object);
  });
}

function normalizeWikiTitle(title) {
  return title.replaceAll('_', ' ').replace(/^File:\s*/i, '').trim().toLowerCase();
}

async function requestWikipedia(parameters) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.search = new URLSearchParams({ ...parameters, origin: '*' });
  const response = await fetch(url);
  if (!response.ok) throw new Error('Wikimedia images are unavailable');
  return response.json();
}

function plainMetadata(value) {
  if (!value) return '';
  const documentValue = new DOMParser().parseFromString(value, 'text/html');
  return documentValue.body.textContent.trim().replace(/\s+/g, ' ');
}

async function loadWikimediaImages() {
  const objects = museumObjects.filter(object => wikipediaPages[object.id] && !object.imageUrl);
  if (!objects.length) return;

  try {
    const titleToObject = new Map(objects.map(object => [normalizeWikiTitle(wikipediaPages[object.id]), object]));
    const imageResults = await requestWikipedia({
      action: 'query', format: 'json', formatversion: '2', redirects: '1',
      prop: 'pageimages', piprop: 'thumbnail|name', pilicense: 'free', pithumbsize: '640',
      titles: objects.map(object => wikipediaPages[object.id]).join('|'),
    });
    const query = imageResults.query || {};
    [...(query.normalized || []), ...(query.redirects || [])].forEach(({ from, to }) => {
      const object = titleToObject.get(normalizeWikiTitle(from));
      if (object) titleToObject.set(normalizeWikiTitle(to), object);
    });

    const imageFiles = [];
    (query.pages || []).forEach(page => {
      const object = titleToObject.get(normalizeWikiTitle(page.title));
      if (!object || !page.thumbnail?.source || !page.pageimage) return;
      object.imageUrl = page.thumbnail.source;
      object.imageFileTitle = page.pageimage;
      imageFiles.push(`File:${page.pageimage}`);
    });
    updateObjectImageDisplays();
    if (!imageFiles.length) return;

    const fileResults = await requestWikipedia({
      action: 'query', format: 'json', formatversion: '2', prop: 'imageinfo',
      iiprop: 'url|extmetadata', titles: [...new Set(imageFiles)].join('|'),
    });
    const objectByFile = new Map(objects.filter(object => object.imageFileTitle)
      .map(object => [normalizeWikiTitle(object.imageFileTitle), object]));
    (fileResults.query?.pages || []).forEach(page => {
      const object = objectByFile.get(normalizeWikiTitle(page.title));
      const metadata = page.imageinfo?.[0]?.extmetadata;
      if (!object || !metadata) return;
      const author = plainMetadata(metadata.Artist?.value) || plainMetadata(metadata.Credit?.value);
      const license = plainMetadata(metadata.LicenseShortName?.value);
      object.imageAttribution = [author, license].filter(Boolean).join(' · ');
      object.imageSourceUrl = metadata.descriptionurl || `https://en.wikipedia.org/wiki/File:${encodeURIComponent(object.imageFileTitle.replaceAll(' ', '_'))}`;
    });
    updateObjectImageDisplays();
  } catch {
    // Les vignettes locales restent visibles si Wikipédia est inaccessible.
  }
}

function openObject(object) {
  if (map) {
    discoveredObjectIds.add(object.id);
    saveAlbum();
    renderAlbum();
    if (quest4State.targetId === object.id) {
      quest4State.targetId = null;
      quest4State.completed += 1;
      saveQuest4();
      activeGuidanceId = null;
      if (routeTargetSelect) routeTargetSelect.value = '';
      setRouteStatus('Objet trouvé ! Reviens voir Pingu pour la suite.');
      setQuestMessage(`Bravo, tu as trouvé ${object.name} ! Reviens voir Pingu pour la prochaine mission.`);
      drawMap();
    }
  }
  if (activeHintTargetId === object.id) {
    activeHintTargetId = null;
    if (map) {
      map.querySelector('.map-object-marker.is-located')?.classList.remove('is-located');
      updatePlayer();
    }
  }
  if (detail.title) {
    detail.title.textContent = object.name;
    detail.meta.textContent = formatObjectMeta(object);
    setObjectArtwork(detail.art, object, `detail-art art-${object.color}`);
    updateImageCredit(detail.imageCredit, object);
    detail.description.textContent = object.description;
  }

  const dialog = document.querySelector('#object-dialog');
  document.querySelector('#dialog-meta').textContent = formatObjectMeta(object);
  setObjectArtwork(document.querySelector('#dialog-art'), object, `dialog-art art-${object.color}`);
  updateImageCredit(document.querySelector('#dialog-image-credit'), object);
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
  grid.dispatchEvent(new CustomEvent('museum:card-moved', { bubbles: true, detail: { card } }));
}

function enableCardMovement(card) {
  let drag = null;
  card.addEventListener('pointerdown', event => {
    if (event.target.closest('button, a')) return;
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
    grid.dispatchEvent(new CustomEvent('museum:card-moved', { bubbles: true, detail: { card } }));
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
  const gameElements = [...grid.querySelectorAll('.pingu-game-shell, .pingu-game-layer')];
  grid.replaceChildren();
  grid.append(...gameElements);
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
    const imageCredit = document.createElement('a');
    imageCredit.className = 'object-image-credit';
    imageCredit.dataset.imageCredit = object.id;
    imageCredit.target = '_blank';
    imageCredit.rel = 'license noopener noreferrer';
    imageCredit.addEventListener('pointerdown', event => event.stopPropagation());
    updateImageCredit(imageCredit, object);
    art.append(makeObjectImage(object, ''), imageCredit);
    const body = document.createElement('span');
    body.className = 'object-card-body';
    const meta = document.createElement('span');
    meta.className = 'object-meta';
    meta.textContent = formatObjectMeta(object);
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
      grid.dispatchEvent(new CustomEvent('museum:cards-rendered', { bubbles: true }));
    });
    actions.append(openButton);
    body.append(meta, title, summary);
    article.append(art, body, actions, removeButton);
    grid.append(article);
    placeCard(article, Math.random() * 100, Math.random() * 100);
    enableCardMovement(article);
  }
  grid.dispatchEvent(new CustomEvent('museum:cards-rendered', { bubbles: true }));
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
const cameraZoom = 1.55;
const museumBlockWidth = 40;
const museumBlockHeight = 28;
const museumColumnCount = 2;
const museumRowCount = 5;
const museumWidth = museumBlockWidth * museumColumnCount;
const museumHeight = museumBlockHeight * museumRowCount;
const museumFirstRow = -Math.floor(museumRowCount / 2) * museumBlockHeight;
const galleryNames = ['inventions', 'sciences', 'cultures', 'océans', 'idées', 'vivant', 'voyages', 'arts'];
const corridor = { firstColumn: 19, lastColumn: 22, firstCrossingRow: 17, lastCrossingRow: 19 };
const galleries = { leftFirstColumn: 11, leftLastColumn: 17, rightFirstColumn: 24, rightLastColumn: 29, firstRow: 13, lastRow: 23 };
const crossingCenterColumn = Math.floor((corridor.firstColumn + corridor.lastColumn) / 2);
const largeDisplayRadius = 1;
const largeDisplayPassingWidth = 2;
const positiveModulo = (value, divisor) => ((value % divisor) + divisor) % divisor;
const wrapMuseumX = x => positiveModulo(x, museumWidth);
const wrapMuseumY = y => museumFirstRow + positiveModulo(y - museumFirstRow, museumHeight);
const wrappedDelta = (from, to, length) => positiveModulo(to - from + length / 2, length) - length / 2;
const casinoDoor = { x: 26, y: -14 };
const casinoFurniture = [
  { x: 25, y: -10, icon: '♠', name: 'table de cartes', type: 'table', cells: [[24, -11], [25, -11], [24, -10], [25, -10]] },
];
const casinoFurnitureCellTypes = new Map(casinoFurniture.flatMap(item => item.cells.map(([x, y]) => [cellKey(x, y), item.type])));
const casinoObstacleCells = new Set(casinoFurnitureCellTypes.keys());
function isCasinoRoom(x, y) {
  const column = wrapMuseumX(x);
  return column >= galleries.rightFirstColumn && column <= galleries.rightLastColumn
    && Math.abs(wrappedDelta(-10, wrapMuseumY(y), museumHeight)) <= 5;
}
const localRow = y => positiveModulo(y, museumBlockHeight);
const isCrossingRow = y => {
  const row = localRow(y);
  return row >= corridor.firstCrossingRow && row <= corridor.lastCrossingRow;
};
const isLargeDisplayPassingColumn = column => (
  (column >= crossingCenterColumn - largeDisplayRadius - largeDisplayPassingWidth && column < crossingCenterColumn - largeDisplayRadius)
  || (column > crossingCenterColumn + largeDisplayRadius && column <= crossingCenterColumn + largeDisplayRadius + largeDisplayPassingWidth)
);
const largeDisplayIds = new Set(['lhc', 'tesla-model-s', 'curiosity', 'falcon-heavy', 'perseverance', 'ingenuity', 'jwst', 'artemis-i', 'dart', 'euclid']);
const displayCells = new Set();
const barrierCells = new Set();

function isWalkable(x, y) {
  x = wrapMuseumX(x);
  y = wrapMuseumY(y);
  const column = positiveModulo(x, museumBlockWidth);
  const row = localRow(y);
  const isBlocked = displayCells.has(cellKey(x, y)) || barrierCells.has(cellKey(x, y)) || casinoObstacleCells.has(cellKey(x, y));
  const isMainCorridor = column >= corridor.firstColumn && column <= corridor.lastColumn;
  const isGallery = row >= galleries.firstRow && row <= galleries.lastRow && (
    (column >= galleries.leftFirstColumn && column <= galleries.leftLastColumn)
    || (column >= galleries.rightFirstColumn && column <= galleries.rightLastColumn)
  );
  const isSideDoorway = (column === corridor.firstColumn - 1 || column === corridor.lastColumn + 1)
    && row >= corridor.firstCrossingRow - 1 && row <= corridor.lastCrossingRow + 1;
  const isLargeDisplayPassingLane = isCrossingRow(y) && isLargeDisplayPassingColumn(column);
  const isConnectingCrossing = isCrossingRow(y);
  return !isBlocked && (isMainCorridor || isGallery || isConnectingCrossing || isSideDoorway || isLargeDisplayPassingLane);
}
let player = { x: crossingCenterColumn + .5, y: .5 };
try {
  if (map && sessionStorage.getItem('museum-return-to-casino') === '1') {
    player = { x: casinoDoor.x + .5, y: casinoDoor.y + 1.5 };
    sessionStorage.removeItem('museum-return-to-casino');
  }
} catch { /* Le retour fonctionne aussi si le stockage de session est indisponible. */ }
let penguinApproachHold = false;
let penguinTrail = Array.from({ length: 51 }, (_, index) => ({
  x: wrapMuseumX(player.x),
  y: wrapMuseumY(player.y - 5 + index / 10),
}));

function penguinPosition() {
  let distanceLeft = 5;
  for (let index = penguinTrail.length - 1; index > 0; index -= 1) {
    const newer = penguinTrail[index];
    const older = penguinTrail[index - 1];
    const dx = wrappedDelta(older.x, newer.x, museumWidth);
    const dy = wrappedDelta(older.y, newer.y, museumHeight);
    const segmentLength = Math.hypot(dx, dy);
    if (segmentLength >= distanceLeft) {
      const ratio = distanceLeft / segmentLength;
      return { x: wrapMuseumX(newer.x - dx * ratio), y: wrapMuseumY(newer.y - dy * ratio) };
    }
    distanceLeft -= segmentLength;
  }
  return penguinTrail[0];
}

function recordPenguinStep() {
  const point = { x: wrapMuseumX(player.x), y: wrapMuseumY(player.y) };
  const last = penguinTrail[penguinTrail.length - 1];
  if (Math.hypot(wrappedDelta(last.x, point.x, museumWidth), wrappedDelta(last.y, point.y, museumHeight)) < .015) return;
  penguinTrail.push(point);
  if (penguinTrail.length > 500) penguinTrail.shift();
}

function cellKey(x, y) {
  return `${x},${y}`;
}

function createCrossingSlots() {
  const largeSlots = [];
  for (const blockX of [0, 1]) {
    for (let blockY = -2; blockY <= 2; blockY += 1) {
      const x = blockX * museumBlockWidth + crossingCenterColumn;
      const y = blockY * museumBlockHeight + Math.floor((corridor.firstCrossingRow + corridor.lastCrossingRow) / 2);
      largeSlots.push({ x, y });
    }
  }
  return shuffle(largeSlots);
}

function createWallSlots(hubs) {
  const slots = [];
  for (const hub of hubs) {
    // Deux emplacements sur les murs haut/bas, plus deux aux murs latéraux.
    for (const offset of [-6, 6]) {
      slots.push({ x: hub.x - 6, y: hub.y + offset });
      slots.push({ x: hub.x + 6, y: hub.y + offset });
    }
    for (const side of [-10, 10]) {
      for (const offset of [-4, 4]) slots.push({ x: hub.x + side, y: hub.y + offset });
    }
  }
  return shuffle(slots);
}

function takeFreeSlot(slots, occupiedCells, clearance = 0, requireWalkable = true) {
  const index = slots.findIndex(({ x, y }) => {
    if (requireWalkable ? !isWalkable(x, y) : isWalkable(x, y)) return false;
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
    }
  }
}

function createMapObjects() {
  const occupiedCells = new Set();
  const objects = shuffle(museumObjects);
  const largeObjects = objects.filter(object => largeDisplayIds.has(object.id));
  const otherObjects = objects.filter(object => !largeDisplayIds.has(object.id));
  const crossingSlots = createCrossingSlots();
  const allCrossingSlots = [...crossingSlots];
  const exhibits = largeObjects.map(object => {
    const slot = takeFreeSlot(crossingSlots, occupiedCells, largeDisplayRadius);
    if (!slot) return null;
    occupiedCells.add(cellKey(slot.x, slot.y));
    reserveLargeDisplay(slot);
    return { object, ...slot, displayType: 'island' };
  }).filter(Boolean);
  const hubs = allCrossingSlots;
  const wallSlots = createWallSlots(hubs);
  const remainingExhibits = otherObjects.map(object => {
    const slot = takeFreeSlot(wallSlots, occupiedCells, 0, false);
    if (!slot) return null;
    occupiedCells.add(cellKey(slot.x, slot.y));
    return { object, ...slot, displayType: 'wall' };
  }).filter(Boolean);

  return shuffle([...exhibits, ...remainingExhibits]);
}

const mapObjects = map ? createMapObjects() : [];
let activeHintTargetId = null;
const usedHintCardIds = new Set();
let pendingHintCardId = null;

function createHintCards() {
  return [-2, -1, 0, 1, 2].map((blockY, index) => {
    const x = crossingCenterColumn + 6;
    const y = blockY * museumBlockHeight + Math.floor((corridor.firstCrossingRow + corridor.lastCrossingRow) / 2);
    return { id: `indice-${index}`, x, y };
  });
}

const hintCards = map ? createHintCards() : [];
let activeGuidanceId = null;

function setRouteStatus(message) {
  if (routeStatus && routeStatus.textContent !== message) routeStatus.textContent = message;
}

function updateGuidanceRoute(firstWorldColumn, firstWorldRow) {
  if (!routePathLine || !routeHalo || !routeDestination) return;
  const target = mapObjects.find(item => item.object.id === activeGuidanceId);
  if (!target) {
    routePathLine.setAttribute('points', '');
    routeHalo.setAttribute('points', '');
    routeDestination.setAttribute('visibility', 'hidden');
    if (activeGuidanceId) setRouteStatus('Impossible de trouver cet objet sur le plan.');
    return;
  }

  const destinationX = player.x + wrappedDelta(player.x, target.x + .5, museumWidth);
  const destinationY = player.y + wrappedDelta(player.y, target.y + .5, museumHeight);
  const points = [
    `${player.x - firstWorldColumn},${player.y - firstWorldRow}`,
    `${player.x - firstWorldColumn},${destinationY - firstWorldRow}`,
    `${destinationX - firstWorldColumn},${destinationY - firstWorldRow}`,
  ].join(' ');
  routePathLine.setAttribute('points', points);
  routeHalo.setAttribute('points', points);
  routeDestination.setAttribute('cx', destinationX - firstWorldColumn);
  routeDestination.setAttribute('cy', destinationY - firstWorldRow);
  routeDestination.setAttribute('visibility', 'visible');
  setRouteStatus(`Guidage vers ${target.object.name} : hauteur, puis côté.`);
}

function beginGuidance(objectId) {
  if (!objectId) return;
  activeGuidanceId = objectId;
  drawMap();
}

function clearGuidance() {
  activeGuidanceId = null;
  if (routeTargetSelect) routeTargetSelect.value = '';
  setRouteStatus('Le tracé vous guidera de salle en salle.');
  drawMap();
}

function showHintChooser(cardId) {
  if (!hintDialog || !hintTargetSelect) return;
  pendingHintCardId = cardId;
  hintTargetSelect.value = '';
  const feedback = document.querySelector('#hint-feedback');
  if (feedback) feedback.textContent = '';
  hintDialog.showModal();
  hintTargetSelect.focus();
}

function revealHint() {
  const target = mapObjects.find(item => item.object.id === hintTargetSelect?.value);
  const feedback = document.querySelector('#hint-feedback');
  if (!target) {
    if (feedback) feedback.textContent = 'Choisissez d’abord un objet dans la liste.';
    return;
  }
  if (pendingHintCardId) usedHintCardIds.add(pendingHintCardId);
  pendingHintCardId = null;
  activeHintTargetId = target.object.id;
  routeTargetSelect.value = target.object.id;
  hintDialog.close();
  beginGuidance(target.object.id);
  map?.focus();
}

function positionStyle(x, y) {
  return `left:${((x + 0.5) / mapWidth) * 100}%;top:${((y + 0.5) / mapHeight) * 100}%`;
}

function updatePenguinMarker() {
  if (!penguinMarker) return;
  const position = penguinPosition();
  const screenX = mapWidth / 2 + wrappedDelta(player.x, position.x, museumWidth) * cameraZoom;
  const screenY = mapHeight / 2 + wrappedDelta(player.y, position.y, museumHeight) * cameraZoom;
  const clamp = (value, extent) => Math.max(8, Math.min(92, value / extent * 100));
  penguinMarker.style.left = `${clamp(screenX, mapWidth)}%`;
  penguinMarker.style.top = `${clamp(screenY, mapHeight)}%`;
  penguinMarker.classList.toggle('is-walking', !penguinApproachHold && pressedDirections.size > 0);
}

function getTileClass(x, y) {
  x = wrapMuseumX(x);
  y = wrapMuseumY(y);
  const key = cellKey(x, y);
  const column = positiveModulo(x, museumBlockWidth);
  const row = localRow(y);
  if (casinoFurnitureCellTypes.get(key) === 'table') return 'tile-casino-table';
  if (barrierCells.has(key)) return 'tile-railing';
  if (displayCells.has(key)) return 'tile-plinth';
  if (!isWalkable(x, y)) return 'tile-wall';
  if (isCasinoRoom(x, y)) return 'tile-casino';
  if (isCrossingRow(y) && isLargeDisplayPassingColumn(column)) return 'tile-passage';
  const isGalleryFloor = row >= galleries.firstRow && row <= galleries.lastRow && (
    (column >= galleries.leftFirstColumn && column <= galleries.leftLastColumn)
    || (column >= galleries.rightFirstColumn && column <= galleries.rightLastColumn)
  );
  if (isGalleryFloor) return 'tile-gallery';
  if (column >= corridor.firstColumn && column <= corridor.lastColumn && !isCrossingRow(y)) return 'tile-hall';
  return 'tile-carpet';
}

let renderedFirstWorldColumn = null;
let renderedFirstWorldRow = null;

function updateCameraTransform(firstWorldColumn, firstWorldRow) {
  const cameraLeft = player.x - mapWidth / 2;
  const cameraTop = player.y - mapHeight / 2;
  const shiftX = (firstWorldColumn - cameraLeft) * cameraZoom * 100 / mapWidth;
  const shiftY = (firstWorldRow - cameraTop) * cameraZoom * 100 / mapHeight;
  mapWorld.style.transform = `translate3d(${shiftX}%, ${shiftY}%, 0) scale(${cameraZoom})`;
}

function drawMap() {
  const firstWorldColumn = Math.floor(player.x - mapWidth / 2);
  const firstWorldRow = Math.floor(player.y - mapHeight / 2);
  mapWorld.querySelectorAll('.map-tile, .map-zone-label').forEach(tile => tile.remove());
  for (let y = 0; y < mapHeight; y += 1) {
    const worldY = firstWorldRow + y;
    for (let x = 0; x < mapWidth; x += 1) {
      const worldX = firstWorldColumn + x;
      const tile = document.createElement('span');
      tile.className = `map-tile ${getTileClass(worldX, worldY)}`;
      tile.style.gridArea = `${y + 1} / ${x + 1}`;
      tile.setAttribute('aria-hidden', 'true');
      mapWorld.prepend(tile);
    }
  }
  for (let worldY = firstWorldRow; worldY < firstWorldRow + mapHeight; worldY += 1) {
    if (localRow(worldY) !== corridor.firstCrossingRow) continue;
    for (let worldX = firstWorldColumn; worldX < firstWorldColumn + mapWidth; worldX += 1) {
      const column = positiveModulo(worldX, museumBlockWidth);
      if (![crossingCenterColumn - 6, crossingCenterColumn, crossingCenterColumn + 6].includes(column)) continue;
      const sign = document.createElement('span');
      sign.className = 'map-zone-label';
      sign.style.cssText = positionStyle(worldX - firstWorldColumn, worldY - firstWorldRow);
      const roomIndex = positiveModulo(
        Math.floor(wrapMuseumY(worldY) / museumBlockHeight) + Math.floor(wrapMuseumX(worldX) / museumBlockWidth),
        galleryNames.length,
      );
      const localColumn = positiveModulo(worldX, museumBlockWidth);
      sign.textContent = localColumn === crossingCenterColumn
        ? `CROISEMENT · ${galleryNames[roomIndex]}`
        : `GALERIE · ${galleryNames[roomIndex]}`;
      mapWorld.append(sign);
    }
  }
  markersRoot.replaceChildren();
  map.querySelector('.map-penguin-marker')?.remove();
  penguinMarker = null;
  const occupiedWallCells = new Set(mapObjects.filter(item => item.displayType === 'wall').map(item => cellKey(item.x, item.y)));
  const wallArt = ['🖼️', '🎨', '📜', '🏺', '🌿', '✦'];
  const appendWallArt = (worldX, worldY, kind) => {
    const screenX = worldX - firstWorldColumn;
    const screenY = worldY - firstWorldRow;
    if (screenX < 0 || screenX >= mapWidth || screenY < 0 || screenY >= mapHeight) return;
    const canonicalCell = cellKey(wrapMuseumX(worldX), wrapMuseumY(worldY));
    if (isWalkable(worldX, worldY) || occupiedWallCells.has(canonicalCell)) return;
    const artwork = document.createElement('span');
    artwork.className = `map-wall-art is-${kind}`;
    artwork.style.cssText = positionStyle(screenX, screenY);
    artwork.textContent = wallArt[positiveModulo(worldX * 3 + worldY * 5, wallArt.length)];
    artwork.setAttribute('aria-hidden', 'true');
    markersRoot.append(artwork);
  };

  for (let worldY = firstWorldRow; worldY < firstWorldRow + mapHeight; worldY += 1) {
    const row = localRow(worldY);
    for (let worldX = firstWorldColumn; worldX < firstWorldColumn + mapWidth; worldX += 1) {
      const column = positiveModulo(worldX, museumBlockWidth);
      // Une décoration sur le mur extérieur de chacune des deux salles.
      if (row === galleries.firstRow + 1
        && (column === galleries.leftFirstColumn - 1 || column === galleries.rightLastColumn + 1)) {
        appendWallArt(worldX, worldY, 'room');
      }

      // Dans l'allée, une décoration murale tous les trois pas, des deux côtés.
      const inCorridorSegment = row < galleries.firstRow || row > galleries.lastRow;
      if (inCorridorSegment && positiveModulo(worldY, 3) === 0
        && (column === corridor.firstColumn - 1 || column === corridor.lastColumn + 1)) {
        appendWallArt(worldX, worldY, 'corridor');
      }

      const finiteColumn = positiveModulo(worldX, museumWidth);
      const inCrossingConnector = (finiteColumn >= 30 && finiteColumn <= 50)
        || finiteColumn >= 70 || finiteColumn <= 10;
      if ((row === corridor.firstCrossingRow - 1 || row === corridor.lastCrossingRow + 1)
        && inCrossingConnector && positiveModulo(finiteColumn, 3) === 0) {
        appendWallArt(worldX, worldY, 'connector');
      }
    }
  }

  mapObjects.forEach(({ object, x, y, displayType }) => {
    const screenX = x - firstWorldColumn;
    const screenY = y - firstWorldRow;
    if (screenX < 0 || screenX >= mapWidth || screenY < 0 || screenY >= mapHeight) return;
    const marker = document.createElement('span');
    marker.className = `map-object-marker is-${displayType}${object.id === activeHintTargetId ? ' is-located' : ''}${object.id === activeGuidanceId ? ' is-guided' : ''} art-${object.color}`;
    marker.style.cssText = positionStyle(screenX, screenY);
    marker.textContent = object.icon;
    const placement = displayType === 'wall' ? 'présenté sur un mur' : displayType === 'island' ? 'grande pièce exposée derrière une barrière' : 'présenté sur un socle';
    marker.setAttribute('aria-label', `${object.name}, ${placement}. Approchez-vous et appuyez sur E pour lire sa fiche.`);
    marker.setAttribute('role', 'img');
    marker.title = object.name;
    markersRoot.append(marker);
  });
  hintCards.forEach(card => {
    if (usedHintCardIds.has(card.id)) return;
    const screenX = card.x - firstWorldColumn;
    const screenY = card.y - firstWorldRow;
    if (screenX < 0 || screenX >= mapWidth || screenY < 0 || screenY >= mapHeight) return;
    const marker = document.createElement('span');
    marker.className = 'map-hint-card';
    marker.style.cssText = positionStyle(screenX, screenY);
    marker.textContent = '?';
    marker.setAttribute('aria-label', 'Carte indice. Approchez-vous et appuyez sur E pour l’utiliser.');
    marker.setAttribute('role', 'img');
    marker.title = 'Choisir l’objet que vous recherchez';
    markersRoot.append(marker);
  });
  for (let worldY = firstWorldRow; worldY < firstWorldRow + mapHeight; worldY += 1) {
    for (let worldX = firstWorldColumn; worldX < firstWorldColumn + mapWidth; worldX += 1) {
      const canonicalX = wrapMuseumX(worldX);
      const canonicalY = wrapMuseumY(worldY);
      const furniture = casinoFurniture.find(item => wrapMuseumX(Math.floor(item.x)) === canonicalX
        && wrapMuseumY(Math.floor(item.y)) === canonicalY);
      if (furniture) {
        const prop = document.createElement('span');
        prop.className = `map-casino-prop is-${furniture.type}`;
        prop.style.left = `${((worldX + furniture.x - Math.floor(furniture.x) - firstWorldColumn) / mapWidth) * 100}%`;
        prop.style.top = `${((worldY + furniture.y - Math.floor(furniture.y) - firstWorldRow) / mapHeight) * 100}%`;
        prop.textContent = furniture.icon;
        prop.setAttribute('aria-label', furniture.name);
        prop.title = furniture.name;
        markersRoot.append(prop);
      }
      if (canonicalX === 26 && canonicalY === wrapMuseumY(-6)) {
        const sign = document.createElement('span');
        sign.className = 'map-casino-sign';
        sign.style.cssText = positionStyle(worldX - firstWorldColumn, worldY - firstWorldRow);
        sign.textContent = 'CASINO';
        sign.setAttribute('aria-hidden', 'true');
        markersRoot.append(sign);
      }
      if (canonicalX === wrapMuseumX(casinoDoor.x) && canonicalY === wrapMuseumY(casinoDoor.y)) {
        const door = document.createElement('span');
        door.className = 'map-casino-door';
        door.style.cssText = positionStyle(worldX - firstWorldColumn, worldY - firstWorldRow);
        door.textContent = '🚪';
        door.setAttribute('role', 'img');
        door.setAttribute('aria-label', 'Porte vers le labyrinthe. Approchez-vous et appuyez sur E.');
        door.title = 'Porte vers le labyrinthe';
        markersRoot.append(door);
      }
    }
  }
  penguinMarker = document.createElement('span');
  penguinMarker.className = 'map-penguin-marker';
  penguinMarker.setAttribute('role', 'img');
  penguinMarker.setAttribute('aria-label', 'Pingu, le pingouin de la quête 4');
  penguinMarker.title = 'Pingu';
  const penguinSprite = document.createElement('span');
  penguinSprite.className = 'map-penguin-sprite';
  penguinSprite.textContent = '🐧';
  penguinMarker.append(penguinSprite);
  map.append(penguinMarker);
  updatePenguinMarker();
  renderedFirstWorldColumn = firstWorldColumn;
  renderedFirstWorldRow = firstWorldRow;
  updateCameraTransform(firstWorldColumn, firstWorldRow);
  updateGuidanceRoute(firstWorldColumn, firstWorldRow);
  updatePlayer();
}

const pressedDirections = new Set();
const directionVectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
let movementFrame = null;
let lastMovementTime = 0;
let wallMessageShown = false;
const movementSpeed = 3;
const sprintSpeed = 5.2;
const playerRadius = .18;
let sprintKeyDown = false;
let sprintButtonOn = false;
let sprinting = false;

function refreshSprintState() {
  sprinting = sprintKeyDown || sprintButtonOn;
  sprintToggle?.setAttribute('aria-pressed', String(sprinting));
  sprintToggle?.setAttribute('aria-label', sprinting ? 'Désactiver le sprint' : 'Activer le sprint');
  map?.classList.toggle('is-sprinting', sprinting && pressedDirections.size > 0);
}

function canOccupy(x, y) {
  const minColumn = Math.floor(x - playerRadius);
  const maxColumn = Math.floor(x + playerRadius);
  const minRow = Math.floor(y - playerRadius);
  const maxRow = Math.floor(y + playerRadius);
  for (let row = minRow; row <= maxRow; row += 1) {
    for (let column = minColumn; column <= maxColumn; column += 1) {
      if (!isWalkable(column, row)) return false;
    }
  }
  return true;
}

function setMoving(direction, isMoving) {
  if (!directionVectors[direction]) return;
  if (isMoving) {
    pressedDirections.add(direction);
    map.classList.add('is-walking');
    refreshSprintState();
    if (movementFrame === null) {
      lastMovementTime = performance.now();
      movementFrame = requestAnimationFrame(advanceMovement);
    }
  } else {
    if (!pressedDirections.delete(direction)) return;
    if (!pressedDirections.size) {
      map.classList.remove('is-walking');
      map.classList.remove('is-sprinting');
      wallMessageShown = false;
      updatePlayer();
    }
  }
}

function advanceMovement(timestamp) {
  movementFrame = null;
  if (!pressedDirections.size) return;

  const elapsed = Math.min((timestamp - lastMovementTime) / 1000, .05);
  lastMovementTime = timestamp;
  let dx = Number(pressedDirections.has('right')) - Number(pressedDirections.has('left'));
  let dy = Number(pressedDirections.has('down')) - Number(pressedDirections.has('up'));
  const magnitude = Math.hypot(dx, dy) || 1;
  const pace = sprinting ? sprintSpeed : movementSpeed;
  dx = dx / magnitude * pace * elapsed;
  dy = dy / magnitude * pace * elapsed;
  const previousCell = cellKey(Math.floor(player.x), Math.floor(player.y));
  const pinguBeforeMove = penguinPosition();
  const distanceToPinguBefore = Math.abs(wrappedDelta(player.x, pinguBeforeMove.x, museumWidth))
    + Math.abs(wrappedDelta(player.y, pinguBeforeMove.y, museumHeight));
  let moved = false;

  const nextX = wrapMuseumX(player.x + dx);
  if (canOccupy(nextX, player.y)) {
    player.x = nextX;
    moved ||= dx !== 0;
  }
  const nextY = wrapMuseumY(player.y + dy);
  if (canOccupy(player.x, nextY)) {
    player.y = nextY;
    moved ||= dy !== 0;
  }

  if (!moved && !wallMessageShown) {
    updatePlayer('Un mur bloque le passage. Suivez les ouvertures vers les galeries.');
    wallMessageShown = true;
  } else if (moved) {
    wallMessageShown = false;
    const distanceToPinguAfter = Math.abs(wrappedDelta(player.x, pinguBeforeMove.x, museumWidth))
      + Math.abs(wrappedDelta(player.y, pinguBeforeMove.y, museumHeight));
    if (penguinApproachHold && distanceToPinguAfter > distanceToPinguBefore + .02) penguinApproachHold = false;
    else if (!penguinApproachHold && distanceToPinguBefore > 1.6 && distanceToPinguAfter < distanceToPinguBefore - .02) penguinApproachHold = true;
    if (!penguinApproachHold) recordPenguinStep();
    updateInteractionPrompt();
    const firstColumn = Math.floor(player.x - mapWidth / 2);
    const firstRow = Math.floor(player.y - mapHeight / 2);
    if (firstColumn !== renderedFirstWorldColumn || firstRow !== renderedFirstWorldRow) {
      drawMap();
    } else {
      updateCameraTransform(firstColumn, firstRow);
      updatePenguinMarker();
      updateGuidanceRoute(firstColumn, firstRow);
      if (cellKey(Math.floor(player.x), Math.floor(player.y)) !== previousCell) updatePlayer();
    }
  }

  movementFrame = requestAnimationFrame(advanceMovement);
}

function adjacentObject() {
  let closest = null;
  let closestDistance = Infinity;
  for (const item of mapObjects) {
    const { x, y, displayType } = item;
    const distance = Math.abs(wrappedDelta(player.x, x + .5, museumWidth))
      + Math.abs(wrappedDelta(player.y, y + .5, museumHeight));
    const reach = displayType === 'island' ? largeDisplayRadius + 1.6 : 1.6;
    if (distance <= reach && distance < closestDistance) {
      closest = item;
      closestDistance = distance;
    }
  }
  return closest ? { item: closest, distance: closestDistance } : null;
}

function adjacentHintCard() {
  let closest = null;
  let closestDistance = Infinity;
  for (const card of hintCards) {
    if (usedHintCardIds.has(card.id)) continue;
    const distance = Math.abs(wrappedDelta(player.x, card.x + .5, museumWidth))
      + Math.abs(wrappedDelta(player.y, card.y + .5, museumHeight));
    if (distance <= 1.6 && distance < closestDistance) {
      closest = card;
      closestDistance = distance;
    }
  }
  return closest ? { card: closest, distance: closestDistance } : null;
}

function adjacentCasinoDoor() {
  const distance = Math.abs(wrappedDelta(player.x, casinoDoor.x + .5, museumWidth))
    + Math.abs(wrappedDelta(player.y, casinoDoor.y + .5, museumHeight));
  return distance <= 1.6 ? { door: casinoDoor, distance } : null;
}

function adjacentCasinoTable() {
  const table = casinoFurniture.find(item => item.type === 'table');
  if (!table) return null;
  const distance = Math.abs(wrappedDelta(player.x, table.x + .5, museumWidth))
    + Math.abs(wrappedDelta(player.y, table.y + .5, museumHeight));
  return distance <= 2.5 ? { table, distance } : null;
}

function nearbyInteraction() {
  const object = adjacentObject();
  const hint = adjacentHintCard();
  const mazeDoor = adjacentCasinoDoor();
  const casinoTable = adjacentCasinoTable();
  const pingu = penguinPosition();
  const penguinDistance = Math.abs(wrappedDelta(player.x, pingu.x, museumWidth))
    + Math.abs(wrappedDelta(player.y, pingu.y, museumHeight));
  const choices = [
    object && { type: 'object', ...object },
    hint && { type: 'hint', ...hint },
    mazeDoor && { type: 'casino-door', ...mazeDoor },
    casinoTable && { type: 'casino-table', ...casinoTable },
    penguinDistance <= 1.6 && { type: 'penguin', distance: penguinDistance },
  ].filter(Boolean);
  if (casinoTable) return { type: 'casino-table', ...casinoTable };
  return choices.sort((first, second) => first.distance - second.distance)[0] || null;
}

let promptedObjectId = null;

function updateInteractionPrompt() {
  const nearby = nearbyInteraction();
  if (penguinDialogue && nearby?.type !== 'penguin') penguinDialogue.hidden = true;
  const nextId = nearby ? `${nearby.type}:${nearby.type === 'hint' ? nearby.card.id : nearby.type === 'object' ? nearby.item.object.id : nearby.type === 'casino-door' ? 'labyrinthe' : nearby.type === 'casino-table' ? 'whitejan' : 'pingu'}` : null;
  if (nextId !== promptedObjectId) {
    promptedObjectId = nextId;
    if (interactionPrompt && interactionPromptLabel) {
      interactionPrompt.hidden = !nearby;
      interactionPromptLabel.textContent = nearby?.type === 'casino-door'
        ? 'Entrer dans le labyrinthe'
        : nearby?.type === 'casino-table'
        ? 'Jouer à WhiteJan (solde fictif)'
        : nearby?.type === 'hint'
        ? 'Utiliser la carte-indice'
        : nearby?.type === 'penguin' ? 'Parler à Pingu'
          : nearby ? `Découvrir ${nearby.item.object.name}` : '';
    }
  }
  return nearby;
}

function currentRoom() {
  if (isCasinoRoom(Math.floor(player.x), Math.floor(player.y))) return 'salle du casino';
  const index = positiveModulo(Math.floor(player.y / museumBlockHeight) + Math.floor(player.x / museumBlockWidth), galleryNames.length);
  const column = positiveModulo(Math.floor(player.x), museumBlockWidth);
  if (localRow(Math.floor(player.y)) >= galleries.firstRow && localRow(Math.floor(player.y)) <= galleries.lastRow
    && ((column >= galleries.leftFirstColumn && column <= galleries.leftLastColumn)
      || (column >= galleries.rightFirstColumn && column <= galleries.rightLastColumn))) return `galerie ${galleryNames[index]}`;
  return isCrossingRow(player.y) ? `croisement ${galleryNames[index]}` : `allée ${galleryNames[index]}`;
}

function updatePlayer(message) {
  visitor.style.cssText = positionStyle(Math.floor(mapWidth / 2), Math.floor(mapHeight / 2));
  const nearby = updateInteractionPrompt();
  if (message) status.textContent = message;
  else if (nearby?.type === 'casino-door') status.textContent = 'Porte du casino : appuyez sur E pour entrer dans le labyrinthe.';
  else if (nearby?.type === 'casino-table') status.textContent = 'Table de cartes : appuyez sur E pour jouer à WhiteJan avec un solde fictif.';
  else if (activeGuidanceId) status.textContent = routeStatus.textContent;
  else if (activeHintTargetId) {
    const target = mapObjects.find(item => item.object.id === activeHintTargetId);
    if (target) {
      const dx = wrappedDelta(player.x, target.x + .5, museumWidth);
      const dy = wrappedDelta(player.y, target.y + .5, museumHeight);
      const direction = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'à gauche' : 'à droite') : (dy < 0 ? 'devant vous' : 'derrière vous');
      const distance = Math.abs(dx) + Math.abs(dy);
      status.textContent = `Carte indice : ${target.object.name} se trouve à environ ${distance} pas, ${direction}. Son repère brille sur le plan.`;
    }
  }
  else if (nearby?.type === 'hint') status.textContent = 'Carte-indice à proximité. Appuyez sur E pour choisir un objet et tracer le chemin.';
  else if (nearby?.type === 'penguin') status.textContent = 'Pingu est près de vous. Appuyez sur E pour lui parler.';
  else if (nearby?.type === 'object') status.textContent = `${nearby.item.object.name} est tout près. Appuyez sur E pour lire sa fiche.`;
  else status.textContent = `Vous vous promenez dans la ${currentRoom()}. Le plan défile au rythme de vos pas.`;
}

function enterLabyrinth() {
  try { sessionStorage.setItem('museum-return-to-casino', '1'); } catch { /* Le lien de retour reste disponible sans sauvegarde. */ }
  window.location.href = 'labyrinthe-portes.html';
}

function enterCardGame() {
  if (window.location.protocol === 'file:') {
    status.textContent = 'WhiteJan nécessite PHP. Lancez « php -S 127.0.0.1:8000 » dans le dossier du projet, puis ouvrez http://127.0.0.1:8000/.';
    return;
  }
  window.location.href = 'whitejan.php';
}

function talkToPingu() {
  if (!quest4State.targetId) {
    const candidates = museumObjects.filter(object => !discoveredObjectIds.has(object.id));
    if (!candidates.length) {
      setQuestMessage('Tu as découvert toute la collection ! Pingu te félicite.');
      if (status) status.textContent = 'Toute la collection est dans ton album. Bravo !';
      if (penguinDialogue) {
        penguinDialogue.textContent = 'Tu as tout vu ! Merci de m’avoir fait visiter le musée.';
        penguinDialogue.hidden = false;
      }
      return;
    }
    quest4State.targetId = shuffle(candidates)[0].id;
    saveQuest4();
  }
  const target = museumObjects.find(object => object.id === quest4State.targetId);
  if (!target) return;
  const dialogues = [
    `J’ai toujours rêvé de voir ${target.name} ! Tu m’aides à le trouver ?`,
    `Oh, ${target.name}… j’en ai tellement entendu parler. J’aimerais le voir de près !`,
    `Tu crois qu’on pourrait retrouver ${target.name} ? Ce serait incroyable !`,
    `Mon rêve de pingouin, c’est de découvrir ${target.name}. On part à sa recherche ?`,
    `J’espère que ${target.name} est exposé quelque part ici. Tu viens avec moi ?`,
    `Je n’ai encore jamais vu ${target.name}… tu me le montreras ?`,
  ];
  if (penguinDialogue) {
    penguinDialogue.textContent = dialogues[Math.floor(Math.random() * dialogues.length)];
    penguinDialogue.hidden = false;
  }
  setQuestMessage(`Pingu aimerait voir ${target.name} (${formatObjectMeta(target)}). Retrouve l’objet dans le musée et appuie sur E près de sa fiche.`);
  status.textContent = `Pingu te confie une mission : retrouve ${target.name}.`;
}

if (map) {
  renderAlbum();
  setQuestMessage(quest4State.targetId
    ? `Pingu te demande de retrouver ${museumObjects.find(object => object.id === quest4State.targetId)?.name}. Approche-toi de lui pour réentendre sa demande.`
    : 'Pingu te suit discrètement. Approche-toi de lui et appuie sur E pour commencer la quête.');
  [...museumObjects].sort((first, second) => first.year.localeCompare(second.year, 'fr') || first.name.localeCompare(second.name, 'fr')).forEach(object => {
    const option = document.createElement('option');
    option.value = object.id;
    option.textContent = `${object.year} · ${object.name}${object.speculative ? ' · projection imaginée' : ''}`;
    routeTargetSelect.append(option);
    hintTargetSelect?.append(option.cloneNode(true));
  });
  routeTargetSelect.addEventListener('change', () => {
    if (routeTargetSelect.value) beginGuidance(routeTargetSelect.value);
    else clearGuidance();
  });
  routeStartButton.addEventListener('click', () => beginGuidance(routeTargetSelect.value));
  routeClearButton.addEventListener('click', clearGuidance);
  hintSubmit?.addEventListener('click', revealHint);
  document.querySelector('#hint-cancel')?.addEventListener('click', () => hintDialog.close());
  hintDialog?.addEventListener('close', () => { pendingHintCardId = null; });
  fullscreenToggle.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await visitLayout.requestFullscreen();
    } catch {
      setRouteStatus('Le plein écran n’est pas disponible dans ce navigateur.');
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const isFullscreen = document.fullscreenElement === visitLayout;
    fullscreenToggle.textContent = isFullscreen ? '× Quitter le plein écran' : '⛶ Plein écran';
    fullscreenToggle.setAttribute('aria-label', isFullscreen ? 'Quitter le plein écran' : 'Afficher la visite en plein écran');
    fullscreenToggle.setAttribute('aria-pressed', String(isFullscreen));
  });
  map.addEventListener('pointerdown', event => {
    if (!event.target.closest('button')) map.focus();
  });
  map.addEventListener('keydown', event => {
    if (event.target.closest('button') && event.key === 'Enter') return;
    const direction = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[event.key];
    if (direction) {
      event.preventDefault();
      setMoving(direction, true);
    }
  });
  sprintToggle?.addEventListener('click', () => {
    sprintButtonOn = !sprintButtonOn;
    refreshSprintState();
    map.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Shift') {
      sprintKeyDown = true;
      refreshSprintState();
      return;
    }
    if (event.key.toLowerCase() !== 'e') return;
    if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    const nearby = nearbyInteraction();
    if (nearby?.type === 'casino-door') enterLabyrinth();
    else if (nearby?.type === 'casino-table') enterCardGame();
    else if (nearby?.type === 'penguin') talkToPingu();
    else if (nearby?.type === 'hint') showHintChooser(nearby.card.id);
    else if (nearby?.type === 'object') openObject(nearby.item.object);
    else status.textContent = 'Rapprochez-vous d’un objet, puis appuyez sur E.';
  });
  window.addEventListener('keyup', event => {
    if (event.key === 'Shift') {
      sprintKeyDown = false;
      refreshSprintState();
      return;
    }
    const direction = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[event.key];
    if (direction) setMoving(direction, false);
  });
  window.addEventListener('blur', () => {
    pressedDirections.clear();
    sprintKeyDown = false;
    sprintButtonOn = false;
    refreshSprintState();
    map.classList.remove('is-walking');
    wallMessageShown = false;
    updatePlayer();
  });
  document.querySelectorAll('[data-move]').forEach(button => {
    const direction = button.dataset.move;
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      setMoving(direction, true);
    });
    button.addEventListener('pointerup', () => setMoving(direction, false));
    button.addEventListener('pointercancel', () => setMoving(direction, false));
    button.addEventListener('lostpointercapture', () => setMoving(direction, false));
    button.addEventListener('click', event => {
      if (event.detail !== 0) return;
      setMoving(direction, true);
      window.setTimeout(() => setMoving(direction, false), 280);
    });
  });
  drawMap();
}

document.querySelector('#dialog-done')?.addEventListener('click', () => document.querySelector('#object-dialog').close());
document.querySelector('#object-dialog')?.addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

void loadWikimediaImages();
