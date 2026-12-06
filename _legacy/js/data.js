/* ==========================================================================
   EXPLORE ALGERIA — Données & illustrations
   Aucune dépendance externe : les visuels sont générés en SVG.
   ========================================================================== */

/* -------------------------------------------------------------------------
   Générateur d'illustrations SVG (scènes stylisées)
   ------------------------------------------------------------------------- */
var __sceneUid = 0;

function sceneSVG(type) {
  var u = "sc" + __sceneUid++;
  var g = function (id) { return 'url(#' + u + "-" + id + ")"; };
  var defs = "";
  var body = "";

  // Palette de base par scène
  switch (type) {
    case "coast":
      defs =
        '<linearGradient id="' + u + '-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#eef8fc"/></linearGradient>' +
        '<linearGradient id="' + u + '-sea" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#3f9dc4"/><stop offset="1" stop-color="#0c4a68"/></linearGradient>';
      body =
        '<rect width="800" height="320" fill="' + g("sky") + '"/>' +
        '<circle cx="600" cy="120" r="64" fill="#fff6d8" opacity="0.95"/>' +
        '<circle cx="600" cy="120" r="104" fill="#ffeeb8" opacity="0.35"/>' +
        '<rect y="300" width="800" height="200" fill="' + g("sea") + '"/>' +
        '<path d="M0 320 Q120 300 240 320 T480 320 T720 320 T960 320" fill="none" stroke="#eaf7ff" stroke-width="3" opacity="0.5"/>' +
        '<path d="M0 360 Q140 340 280 360 T560 360 T840 360" fill="none" stroke="#d3eefb" stroke-width="3" opacity="0.4"/>' +
        '<path d="M0 300 L0 500 L260 500 L300 420 Q220 360 180 300 Z" fill="#9d7c56"/>' +
        '<path d="M0 300 L60 300 Q120 380 120 500 L0 500 Z" fill="#7d6244"/>' +
        '<path d="M300 470 l70 -46 46 34 -40 42 z" fill="#f7fbff" opacity="0.85"/>';
      break;

    case "ruins":
      defs =
        '<linearGradient id="' + u + '-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#fbe1b0"/><stop offset="1" stop-color="#e9a866"/></linearGradient>' +
        '<linearGradient id="' + u + '-col" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#efe3c6"/><stop offset="1" stop-color="#c9b48a"/></linearGradient>';
      body =
        '<rect width="800" height="360" fill="' + g("sky") + '"/>' +
        '<circle cx="640" cy="120" r="58" fill="#fff3d0" opacity="0.9"/>' +
        '<rect y="360" width="800" height="140" fill="#d8c19a"/>' +
        '<path d="M0 360 Q400 330 800 360 L800 500 L0 500 Z" fill="#c8ad82"/>' +
        '<g fill="' + g("col") + '">' +
        '<rect x="120" y="200" width="46" height="170" rx="4"/>' +
        '<rect x="230" y="170" width="46" height="200" rx="4"/>' +
        '<rect x="340" y="215" width="46" height="155" rx="4"/>' +
        '<rect x="560" y="185" width="46" height="185" rx="4"/>' +
        '<rect x="670" y="220" width="46" height="150" rx="4"/></g>' +
        '<g fill="#b9a375">' +
        '<rect x="110" y="188" width="66" height="16" rx="3"/>' +
        '<rect x="220" y="158" width="66" height="16" rx="3"/>' +
        '<rect x="330" y="203" width="66" height="16" rx="3"/>' +
        '<rect x="550" y="173" width="66" height="16" rx="3"/>' +
        '<rect x="660" y="208" width="66" height="16" rx="3"/></g>' +
        '<path d="M430 370 L430 300 A40 40 0 0 1 510 300 L510 370" fill="none" stroke="#c9b48a" stroke-width="18"/>';
      break;

    case "mountain":
      defs =
        '<linearGradient id="' + u + '-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#aecbe4"/><stop offset="1" stop-color="#eef6fb"/></linearGradient>';
      body =
        '<rect width="800" height="500" fill="' + g("sky") + '"/>' +
        '<circle cx="180" cy="110" r="54" fill="#fff7dd" opacity="0.9"/>' +
        '<path d="M0 360 L180 170 L340 360 Z" fill="#7d97ad"/>' +
        '<path d="M250 360 L470 120 L690 360 Z" fill="#5f7d97"/>' +
        '<path d="M540 380 L720 190 L800 300 L800 500 L540 500 Z" fill="#4a6a83"/>' +
        '<path d="M250 360 L470 120 L690 360 Z" fill="none"/>' +
        '<path d="M420 190 L470 120 L520 190 L495 205 L470 180 L445 210 Z" fill="#ffffff" opacity="0.9"/>' +
        '<path d="M150 220 L180 170 L215 220 L195 232 L180 212 L165 235 Z" fill="#ffffff" opacity="0.85"/>' +
        '<path d="M0 430 Q200 380 400 430 T800 420 L800 500 L0 500 Z" fill="#3d5a70"/>';
      break;

    case "city":
      defs =
        '<linearGradient id="' + u + '-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#f7d39a"/><stop offset="0.55" stop-color="#e28a5c"/><stop offset="1" stop-color="#a9524a"/></linearGradient>';
      body =
        '<rect width="800" height="500" fill="' + g("sky") + '"/>' +
        '<circle cx="560" cy="150" r="66" fill="#ffe9be" opacity="0.9"/>' +
        '<rect y="360" width="800" height="140" fill="#3a2a33"/>' +
        '<rect x="60" y="250" width="90" height="150" fill="#43303a"/>' +
        '<rect x="170" y="220" width="70" height="180" fill="#392733"/>' +
        '<rect x="300" y="270" width="110" height="130" fill="#43303a"/>' +
        '<rect x="460" y="235" width="80" height="165" fill="#392733"/>' +
        '<rect x="600" y="260" width="130" height="140" fill="#43303a"/>' +
        '<path d="M185 222 a30 30 0 0 1 60 0 z" fill="#e9d2b4"/>' +
        '<path d="M470 237 a40 40 0 0 1 60 0 z" fill="#e9d2b4"/>' +
        '<rect x="238" y="150" width="16" height="250" fill="#2e2029"/>' +
        '<path d="M238 150 a8 14 0 0 1 16 0 z" fill="#e9d2b4"/>' +
        '<circle cx="246" cy="140" r="7" fill="#f7d98a"/>' +
        '<g fill="#f6cf7a">' +
        '<rect x="82" y="275" width="10" height="14"/><rect x="108" y="275" width="10" height="14"/>' +
        '<rect x="186" y="255" width="10" height="14"/><rect x="210" y="255" width="10" height="14"/>' +
        '<rect x="320" y="300" width="10" height="14"/><rect x="350" y="300" width="10" height="14"/>' +
        '<rect x="480" y="265" width="10" height="14"/><rect x="510" y="265" width="10" height="14"/>' +
        '<rect x="625" y="290" width="10" height="14"/><rect x="660" y="290" width="10" height="14"/></g>';
      break;

    case "oasis":
      defs =
        '<linearGradient id="' + u + '-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffe4b0"/><stop offset="1" stop-color="#f2b062"/></linearGradient>' +
        '<linearGradient id="' + u + '-water" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#6fc0cf"/><stop offset="1" stop-color="#2f8ba3"/></linearGradient>';
      body =
        '<rect width="800" height="500" fill="' + g("sky") + '"/>' +
        '<circle cx="640" cy="120" r="52" fill="#fff4d0" opacity="0.9"/>' +
        '<path d="M0 300 Q200 250 400 300 T800 290 V500 H0 Z" fill="#e0a860"/>' +
        '<path d="M0 360 Q240 320 480 370 T800 350 V500 H0 Z" fill="#cf8f45"/>' +
        '<ellipse cx="520" cy="400" rx="180" ry="58" fill="' + g("water") + '"/>' +
        '<ellipse cx="500" cy="392" rx="120" ry="30" fill="#9fd6df" opacity="0.5"/>' +
        '<g stroke="#3f7d45" stroke-width="10" stroke-linecap="round">' +
        '<path d="M150 380 q-8 -70 6 -120"/>' +
        '<path d="M300 400 q6 -80 -6 -130"/></g>' +
        '<g fill="#2f7d4f">' +
        '<path d="M156 260 q-46 -30 -78 -18 q40 6 78 22 z"/>' +
        '<path d="M156 260 q44 -34 80 -22 q-42 8 -80 26 z"/>' +
        '<path d="M156 258 q-16 -46 4 -74 q6 40 4 74 z"/>' +
        '<path d="M290 268 q-44 -28 -74 -16 q38 6 74 20 z"/>' +
        '<path d="M290 268 q42 -32 76 -20 q-40 8 -76 24 z"/>' +
        '<path d="M290 266 q-14 -44 6 -70 q4 38 2 70 z"/></g>';
      break;

    case "desert":
    default:
      defs =
        '<linearGradient id="' + u + '-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#fcd9a8"/><stop offset="0.5" stop-color="#f4a259"/><stop offset="1" stop-color="#e07b39"/></linearGradient>';
      body =
        '<rect width="800" height="500" fill="' + g("sky") + '"/>' +
        '<circle cx="600" cy="140" r="70" fill="#fff2cf" opacity="0.95"/>' +
        '<circle cx="600" cy="140" r="112" fill="#ffe6b0" opacity="0.35"/>' +
        '<path d="M0 320 Q200 260 400 320 T800 300 V500 H0 Z" fill="#e0973f"/>' +
        '<path d="M0 360 Q250 300 480 370 T800 350 V500 H0 Z" fill="#c9772f"/>' +
        '<path d="M0 420 Q260 360 520 420 T800 400 V500 H0 Z" fill="#a85f25"/>';
      break;
  }

  return (
    '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' +
    "<defs>" + defs + "</defs>" + body + "</svg>"
  );
}

/* -------------------------------------------------------------------------
   Destinations
   ------------------------------------------------------------------------- */
var CATEGORIES = [
  { id: "all", label: "Tout" },
  { id: "ville", label: "Villes & culture" },
  { id: "patrimoine", label: "Patrimoine & histoire" },
  { id: "mer", label: "Mer & littoral" },
  { id: "desert", label: "Désert & Sahara" },
  { id: "montagne", label: "Montagnes & nature" },
  { id: "oasis", label: "Oasis" }
];

var DESTINATIONS = [
  {
    id: "alger",
    name: "Alger",
    region: "Centre — Wilaya d'Alger",
    category: "ville",
    scene: "city",
    rating: 4.8,
    reviews: 1240,
    duration: "3 à 4 jours",
    bestTime: "Avril à juin · Septembre à octobre",
    price: "À partir de 18 000 DA",
    short: "La capitale blanche, sa Casbah classée à l'UNESCO et sa baie lumineuse.",
    long:
      "Perchée sur les collines face à la Méditerranée, Alger séduit par son contraste entre modernité et patrimoine. La Casbah, classée au patrimoine mondial de l'UNESCO, dévoile un dédale de ruelles, de palais ottomans et de terrasses. La Grande Poste, la cathédrale Notre-Dame d'Afrique et les jardins d'essai complètent une escale culturelle et balnéaire incontournable.",
    highlights: ["La Casbah d'Alger (UNESCO)", "Basilique Notre-Dame d'Afrique", "Grande Poste & centre historique", "Corniche et plages de la baie"],
    tags: ["Capitale", "UNESCO", "Histoire", "Corniche"]
  },
  {
    id: "tassili",
    name: "Tassili n'Ajjer",
    region: "Sud — Illizi / Djanet",
    category: "desert",
    scene: "desert",
    rating: 4.9,
    reviews: 860,
    duration: "5 à 7 jours",
    bestTime: "Octobre à mars",
    price: "Expédition organisée",
    short: "Un musée à ciel ouvert : gravures rupestres et paysages de grès lunaires.",
    long:
      "Immense plateau de grès du Sahara, le Tassili n'Ajjer est un site UNESCO célèbre pour ses milliers de peintures et gravures rupestres. Ses formations rocheuses spectaculaires, ses arches naturelles et ses dunes dorées en font une destination de trek et d'aventure mythique. L'accès se fait généralement en expédition guidée depuis Djanet.",
    highlights: ["Art rupestre préhistorique (UNESCO)", "Arches et forêts de pierre", "Bivouacs sous les étoiles", "Trek encadré dans le Sahara"],
    tags: ["UNESCO", "Sahara", "Trek", "Aventure"]
  },
  {
    id: "ghardaia",
    name: "Vallée du M'Zab",
    region: "Nord-Sahara — Ghardaïa",
    category: "oasis",
    scene: "oasis",
    rating: 4.7,
    reviews: 640,
    duration: "2 à 3 jours",
    bestTime: "Octobre à avril",
    price: "À partir de 15 000 DA",
    short: "Cités oasiennes pentues et architecture millénaire du M'Zab (UNESCO).",
    long:
      "Ghardaïa et ses cités voisines forment la Vallée du M'Zab, un ensemble urbain unique classé à l'UNESCO. L'architecture mozabite, aux maisons en cascade autour de la mosquée, étonne par sa cohérence et son adaptation au climat saharien. Palmeraies, marchés et artisanat du tapis rythment la vie d'oasis à l'authenticité préservée.",
    highlights: ["Cinq cités mozabites (UNESCO)", "Architecture en gradins", "Palmeraies & artisanat", "Marché de Ghardaïa"],
    tags: ["UNESCO", "Oasis", "Architecture", "Artisanat"]
  },
  {
    id: "constantine",
    name: "Constantine",
    region: "Est — Wilaya de Constantine",
    category: "ville",
    scene: "city",
    rating: 4.7,
    reviews: 730,
    duration: "2 jours",
    bestTime: "Avril à juin · Septembre à novembre",
    price: "À partir de 12 000 DA",
    short: "La ville des ponts, suspendue au-dessus des gorges du Rhumel.",
    long:
      "Bâtie sur un rocher spectaculaire, Constantine est l'une des villes les plus vertigineuses d'Algérie. Ses ponts qui enjambent les gorges du Rhumel, le palais d'Ahmed Bey et le musée national Cirta racontent une histoire millénaire. L'ambiance animée de ses souks et sa gastronomie en font une étape culturelle forte.",
    highlights: ["Pont Sidi M'Cid et gorges du Rhumel", "Palais d'Ahmed Bey", "Musée national Cirta", "Souks et vieille ville"],
    tags: ["Ville des ponts", "Histoire", "Gastronomie", "Panorama"]
  },
  {
    id: "timgad",
    name: "Timgad",
    region: "Est — Batna",
    category: "patrimoine",
    scene: "ruins",
    rating: 4.8,
    reviews: 520,
    duration: "1 jour",
    bestTime: "Mars à juin · Septembre à novembre",
    price: "À partir de 8 000 DA",
    short: "La « Pompéi africaine » : une cité romaine intacte classée à l'UNESCO.",
    long:
      "Fondée par l'empereur Trajan vers l'an 100, Timgad est l'un des exemples les plus complets d'urbanisme romain en Afrique du Nord. Son plan en damier, son arc de triomphe, son théâtre et ses thermes se visitent dans un cadre saisissant au pied des Aurès. Un site incontournable pour les amoureux d'histoire.",
    highlights: ["Arc de Trajan", "Théâtre romain de 3 500 places", "Plan urbain antique (UNESCO)", "Thermes et bibliothèque"],
    tags: ["UNESCO", "Rome antique", "Archéologie", "Aurès"]
  },
  {
    id: "djemila",
    name: "Djemila",
    region: "Est — Sétif",
    category: "patrimoine",
    scene: "ruins",
    rating: 4.7,
    reviews: 410,
    duration: "1 jour",
    bestTime: "Avril à juin · Septembre à octobre",
    price: "À partir de 7 000 DA",
    short: "Cité romaine de montagne, joyau archéologique classé à l'UNESCO.",
    long:
      "Perchée à 900 m d'altitude dans les hauts plateaux, Djemila (l'antique Cuicul) est réputée pour la beauté de son site et la finesse de ses mosaïques. Son forum, son temple, ses basiliques chrétiennes et son baptistère témoignent de la richesse de la cité romaine et paléochrétienne. Le musée expose un remarquable ensemble de mosaïques.",
    highlights: ["Forum et temple romain (UNESCO)", "Mosaïques du musée", "Basilique chrétienne", "Panorama de montagne"],
    tags: ["UNESCO", "Rome antique", "Mosaïques", "Montagne"]
  },
  {
    id: "tipaza",
    name: "Tipaza",
    region: "Centre — Wilaya de Tipaza",
    category: "mer",
    scene: "coast",
    rating: 4.6,
    reviews: 590,
    duration: "1 à 2 jours",
    bestTime: "Mai à septembre",
    price: "À partir de 9 000 DA",
    short: "Ruines romaines face à la mer, entre plages et pinèdes.",
    long:
      "Ancienne cité romaine posée au bord de la Méditerranée, Tipaza mêle vestiges archéologiques et littoral préservé. Théâtre, thermes et nécropoles se découvrent face à une mer turquoise, dans un cadre verdoyant. C'est aussi une escapade balnéaire idéale, à deux pas d'Alger.",
    highlights: ["Site romain au bord de l'eau (UNESCO)", "Plages et criques", "Parc archéologique", "Pinèdes et littoral"],
    tags: ["UNESCO", "Mer", "Romaine", "Plage"]
  },
  {
    id: "hoggar",
    name: "Hoggar & Atakor",
    region: "Sud — Tamanrasset",
    category: "montagne",
    scene: "mountain",
    rating: 4.9,
    reviews: 480,
    duration: "4 à 6 jours",
    bestTime: "Novembre à février",
    price: "Expédition organisée",
    short: "Massif volcanique du Sahara : pics de lave, dunes et immensité.",
    long:
      "Le Hoggar est un massif volcanique qui s'élève au cœur du Sahara, culminant à plus de 2 900 m au mont Tahat. Paysages de lave, aiguilles de roche, oasis de Tamanrasset et culture touarègue composent une expérience unique. Les levers et couchers de soleil sur l'Atakor comptent parmi les plus beaux du monde.",
    highlights: ["Assekrem et lever de soleil", "Mont Tahat (2 918 m)", "Culture touarègue", "Bivouacs dans l'Atakor"],
    tags: ["Sahara", "Montagne", "Touareg", "Aventure"]
  },
  {
    id: "oran",
    name: "Oran",
    region: "Ouest — Wilaya d'Oran",
    category: "mer",
    scene: "coast",
    rating: 4.5,
    reviews: 680,
    duration: "2 à 3 jours",
    bestTime: "Mai à septembre",
    price: "À partir de 13 000 DA",
    short: "La ville portuaire vibrante de l'ouest, sa rade et son ambiance musicale.",
    long:
      "Deuxième ville du pays, Oran est une cité portuaire pleine de vie, célèbre pour son raï et son art de vivre. Le fort de Santa Cruz domine la rade, tandis que la place du 1er-Novembre et le quartier de Sidi El Houari racontent l'histoire méditerranéenne de la ville. Les plages de l'ouest complètent l'escale.",
    highlights: ["Fort de Santa Cruz", "Rade et port d'Oran", "Musique raï", "Plages de l'ouest algérien"],
    tags: ["Mer", "Musique", "Vie nocturne", "Histoire"]
  },
  {
    id: "bejaia",
    name: "Béjaïa",
    region: "Kabylie — Wilaya de Béjaïa",
    category: "mer",
    scene: "coast",
    rating: 4.7,
    reviews: 620,
    duration: "2 à 3 jours",
    bestTime: "Juin à septembre",
    price: "À partir de 11 000 DA",
    short: "Le golfe de Kabylie : eaux turquoise, montagnes et cap Carbon.",
    long:
      "Nichée entre mer et montagnes de Kabylie, Béjaïa offre un littoral parmi les plus beaux d'Algérie. Le cap Carbon, les Aiguades et les plages sauvages côtoient une vieille ville chargée d'histoire. Une destination parfaite pour combiner baignade, randonnée et découverte culturelle berbère.",
    highlights: ["Cap Carbon et phare", "Plages des Aiguades", "Corniche kabyle", "Culture et artisanat berbère"],
    tags: ["Mer", "Kabylie", "Randonnée", "Plage"]
  },
  {
    id: "timimoun",
    name: "Timimoun",
    region: "Sud-Ouest — Adrar",
    category: "oasis",
    scene: "oasis",
    rating: 4.6,
    reviews: 350,
    duration: "2 à 3 jours",
    bestTime: "Novembre à mars",
    price: "À partir de 14 000 DA",
    short: "La « perle rouge » du Gourara, oasis et architecture de terre.",
    long:
      "Timimoun, surnommée la perle rouge du Gourara, séduit par ses ksour en terre ocre, ses palmeraies et ses foggaras (canaux d'irrigation ancestraux). Au bord d'un grand sebkha, la ville offre des couchers de soleil flamboyants et une culture saharienne raffinée, entre musique et hospitalité.",
    highlights: ["Ksour en terre rouge", "Palmeraies et foggaras", "Couchers de soleil sur le sebkha", "Musique et poésie du Gourara"],
    tags: ["Oasis", "Sahara", "Architecture", "Culture"]
  },
  {
    id: "sahara",
    name: "Grand Erg Occidental",
    region: "Sud — El Menia / Adrar",
    category: "desert",
    scene: "desert",
    rating: 4.8,
    reviews: 300,
    duration: "3 à 5 jours",
    bestTime: "Novembre à février",
    price: "Expédition organisée",
    short: "Mer de dunes dorées, bivouacs et silence absolu du grand désert.",
    long:
      "Le Grand Erg Occidental est un océan de dunes qui s'étend à perte de vue. Escapades en 4x4, nuits sous les étoiles et rencontres avec les nomades offrent une immersion totale dans le Sahara. Les lumières du matin et du soir transforment le sable en une palette infinie d'ocres et de roses.",
    highlights: ["Dunes à perte de vue", "Nuits en bivouac", "Sorties 4x4", "Rencontres nomades"],
    tags: ["Sahara", "Dunes", "Bivouac", "Aventure"]
  }
];

/* -------------------------------------------------------------------------
   Galerie
   ------------------------------------------------------------------------- */
var GALLERY = [
  { id: "g1", title: "Dunes du Sahara", place: "Grand Erg Occidental", scene: "desert", size: "large" },
  { id: "g2", title: "La Casbah", place: "Alger", scene: "city", size: "tall" },
  { id: "g3", title: "Golfe de Kabylie", place: "Béjaïa", scene: "coast", size: "normal" },
  { id: "g4", title: "Cité romaine", place: "Timgad", scene: "ruins", size: "normal" },
  { id: "g5", title: "Vallée du M'Zab", place: "Ghardaïa", scene: "oasis", size: "tall" },
  { id: "g6", title: "Pics de l'Atakor", place: "Hoggar", scene: "mountain", size: "large" },
  { id: "g7", title: "Cité des ponts", place: "Constantine", scene: "city", size: "normal" },
  { id: "g8", title: "Ruines face à la mer", place: "Tipaza", scene: "coast", size: "normal" },
  { id: "g9", title: "Palmeraie du Gourara", place: "Timimoun", scene: "oasis", size: "normal" },
  { id: "g10", title: "Architecture de terre", place: "Ghardaïa", scene: "oasis", size: "tall" },
  { id: "g11", title: "Tassili n'Ajjer", place: "Djanet", scene: "desert", size: "large" },
  { id: "g12", title: "Montagnes des Aurès", place: "Batna", scene: "mountain", size: "normal" }
];

/* -------------------------------------------------------------------------
   Témoignages
   ------------------------------------------------------------------------- */
var TESTIMONIALS = [
  {
    name: "Amine B.",
    role: "Voyageur · Alger",
    text: "Une découverte magnifique. L'organisation du séjour dans le Sahara était irréprochable et les paysages du Tassili m'ont marqué à vie.",
    scene: "desert"
  },
  {
    name: "Claire M.",
    role: "Photographe · Paris",
    text: "La lumière de Tipaza au coucher du soleil et l'accueil algérien restent mes plus beaux souvenirs. Je reviendrai sans hésiter.",
    scene: "coast"
  },
  {
    name: "Yacine T.",
    role: "Étudiant · Oran",
    text: "J'ai redécouvert mon propre pays. Les fiches destinations sont claires et donnent vraiment envie de partir sur les routes.",
    scene: "city"
  }
];

/* -------------------------------------------------------------------------
   Statistiques
   ------------------------------------------------------------------------- */
var STATS = [
  { value: "58", label: "Wilayas à explorer" },
  { value: "7", label: "Sites UNESCO" },
  { value: "1 200 km", label: "De côtes méditerranéennes" },
  { value: "2 918 m", label: "Point culminant (Tahat)" }
];

/* -------------------------------------------------------------------------
   Fonctions utilitaires partagées
   ------------------------------------------------------------------------- */
function getDestinationById(id) {
  for (var i = 0; i < DESTINATIONS.length; i++) {
    if (DESTINATIONS[i].id === id) return DESTINATIONS[i];
  }
  return null;
}

function categoryLabel(id) {
  for (var i = 0; i < CATEGORIES.length; i++) {
    if (CATEGORIES[i].id === id) return CATEGORIES[i].label;
  }
  return id;
}

function starsHTML(rating) {
  var full = Math.round(rating);
  var out = "";
  for (var i = 1; i <= 5; i++) {
    out += '<span class="star' + (i <= full ? " is-on" : "") + '">★</span>';
  }
  return out;
}
