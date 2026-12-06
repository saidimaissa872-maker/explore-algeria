import type { Destination } from "@/types";

const unesco = (id: string, label: string) => ({
  label: `UNESCO — ${label}`,
  url: `https://whc.unesco.org/en/list/${id}`,
  verifiedAt: null,
  isOfficial: true
});

const unescoDz = {
  label: "UNESCO — Algérie (État partie)",
  url: "https://whc.unesco.org/en/statesparties/dz",
  verifiedAt: null,
  isOfficial: true
};

export const destinations: Destination[] = [
  {
    id: "alger",
    slug: "alger",
    name: { fr: "Alger", en: "Algiers" },
    regionId: "centre",
    categories: ["villes", "patrimoine-culturel", "sites-historiques"],
    short: {
      fr: "La capitale blanche, entre baie méditerranéenne et Casbah millénaire.",
      en: "The white capital, between a Mediterranean bay and a millennia-old Kasbah."
    },
    description: {
      fr: "Alger se déploie autour de sa baie, avec une vieille ville classée au patrimoine mondial. La Casbah, le Jardin d'Essai et Notre-Dame d'Afrique offrent un aperçu de l'histoire, de la botanique et de l'architecture de la capitale.",
      en: "Algiers unfolds around its bay, home to a UNESCO-listed old town. The Kasbah, the Jardin d'Essai and Notre-Dame d'Afrique offer a glimpse into the capital's history, botany and architecture."
    },
    location: {
      fr: "Centre-nord de l'Algérie, sur la côte méditerranéenne.",
      en: "North-central Algeria, on the Mediterranean coast."
    },
    attractions: {
      fr: ["La Casbah", "Le Jardin d'Essai", "Notre-Dame d'Afrique"],
      en: ["The Kasbah", "The Jardin d'Essai", "Notre-Dame d'Afrique"]
    },
    activities: {
      fr: [
        "Promenade dans la Casbah",
        "Découverte du Jardin d'Essai",
        "Balade sur la baie et le front de mer",
        "Visite de Notre-Dame d'Afrique"
      ],
      en: [
        "Walk through the Kasbah",
        "Discover the Jardin d'Essai",
        "Stroll along the bay and waterfront",
        "Visit Notre-Dame d'Afrique"
      ]
    },
    tips: {
      fr: [
        "Prévoyez des chaussures confortables pour les ruelles de la Casbah.",
        "Privilégiez les heures fraîches pour les visites en extérieur.",
        "Renseignez-vous localement sur les conditions d'accès aux sites."
      ],
      en: [
        "Bring comfortable shoes for the Kasbah's narrow streets.",
        "Prefer cooler hours for outdoor visits.",
        "Check locally for current site access conditions."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "2 à 3 jours", en: "2 to 3 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Culture, ville, patrimoine", en: "Culture, city, heritage" }
      }
    ],
    sources: [unesco("565", "Casbah d'Alger"), unescoDz],
    coordinates: null,
    visual: "city",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "oran",
    slug: "oran",
    name: { fr: "Oran", en: "Oran" },
    regionId: "ouest",
    categories: ["villes", "plages", "patrimoine-culturel"],
    short: {
      fr: "Une ville portuaire vivante, célèbre pour son front de mer et son fort.",
      en: "A lively port city, famous for its waterfront and its fort."
    },
    description: {
      fr: "Oran conjugue énergie urbaine et héritage méditerranéen. Le fort de Santa Cruz domine la ville, tandis que le front de mer et les quartiers historiques invitent à la flânerie.",
      en: "Oran blends urban energy with Mediterranean heritage. The Santa Cruz fort overlooks the city, while the waterfront and historic districts invite you to wander."
    },
    location: {
      fr: "Nord-ouest de l'Algérie, sur la côte méditerranéenne.",
      en: "North-western Algeria, on the Mediterranean coast."
    },
    attractions: {
      fr: ["Le fort de Santa Cruz", "Le front de mer", "Les quartiers historiques"],
      en: ["Santa Cruz fort", "The waterfront", "Historic districts"]
    },
    activities: {
      fr: [
        "Panorama depuis Santa Cruz",
        "Balade sur le front de mer",
        "Découverte de l'architecture urbaine",
        "Soirées culturelles locales"
      ],
      en: [
        "Panorama from Santa Cruz",
        "Walk along the waterfront",
        "Discover the city's architecture",
        "Local cultural evenings"
      ]
    },
    tips: {
      fr: [
        "Le fort est situé en hauteur : prévoyez de l'eau et de la protection solaire.",
        "Le front de mer est agréable en fin de journée.",
        "Renseignez-vous sur les horaires réels des sites avant la visite."
      ],
      en: [
        "The fort sits on a hill: bring water and sun protection.",
        "The waterfront is pleasant in the late afternoon.",
        "Check the actual opening hours of sites before visiting."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 à 2 jours", en: "1 to 2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Ville, culture, détente", en: "City, culture, relaxation" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "coast",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "constantine",
    slug: "constantine",
    name: { fr: "Constantine", en: "Constantine" },
    regionId: "est",
    categories: ["villes", "patrimoine-culturel", "sites-historiques"],
    short: {
      fr: "La ville des ponts suspendus, perchée sur ses gorges spectaculaires.",
      en: "The city of suspension bridges, perched above spectacular gorges."
    },
    description: {
      fr: "Constantine est bâtie sur un plateau rocheux entaillé par les gorges du Rhumel. Ses ponts, sa vieille ville et son patrimoine architectural en font une étape marquante de l'est algérien.",
      en: "Constantine is built on a rocky plateau carved by the Rhumel gorges. Its bridges, old town and architectural heritage make it a landmark stop in eastern Algeria."
    },
    location: {
      fr: "Nord-est de l'Algérie, à l'intérieur des terres.",
      en: "North-eastern Algeria, inland."
    },
    attractions: {
      fr: ["Les ponts suspendus", "La vieille ville", "Les gorges du Rhumel"],
      en: ["The suspension bridges", "The old town", "The Rhumel gorges"]
    },
    activities: {
      fr: [
        "Traversée des ponts",
        "Promenade dans la vieille ville",
        "Observation des gorges",
        "Découverte du patrimoine local"
      ],
      en: [
        "Cross the bridges",
        "Walk through the old town",
        "Observe the gorges",
        "Discover local heritage"
      ]
    },
    tips: {
      fr: [
        "Certains points de vue demandent de marcher : prévoyez du temps.",
        "La ville est en relief, anticipez les dénivelés.",
        "Vérifiez l'accessibilité actuelle des sites auprès des sources locales."
      ],
      en: [
        "Some viewpoints require walking: allow enough time.",
        "The city is hilly, so plan for elevation changes.",
        "Check current site access with local sources."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 à 2 jours", en: "1 to 2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Patrimoine, architecture", en: "Heritage, architecture" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "city",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "bejaia",
    slug: "bejaia",
    name: { fr: "Béjaïa", en: "Béjaïa" },
    regionId: "nord",
    categories: ["montagnes", "plages", "parcs-naturels"],
    short: {
      fr: "Entre massif du Gouraya et Cap Carbon, un littoral spectaculaire.",
      en: "Between the Gouraya massif and Cap Carbon, a spectacular coastline."
    },
    description: {
      fr: "Béjaïa associe mer et montagne. Le parc national du Gouraya et le Cap Carbon offrent des panoramas sur la baie, tandis que la ville garde un riche passé méditerranéen.",
      en: "Béjaïa combines sea and mountains. The Gouraya national park and Cap Carbon offer views over the bay, while the city retains a rich Mediterranean past."
    },
    location: {
      fr: "Côte nord de l'Algérie, en Kabylie.",
      en: "Northern coast of Algeria, in Kabylie."
    },
    attractions: {
      fr: ["Le parc national du Gouraya", "Le Cap Carbon", "La baie de Béjaïa"],
      en: ["Gouraya national park", "Cap Carbon", "The bay of Béjaïa"]
    },
    activities: {
      fr: [
        "Randonnée au Gouraya",
        "Balade au Cap Carbon",
        "Découverte du littoral",
        "Observation des paysages de la baie"
      ],
      en: [
        "Hike in Gouraya",
        "Walk at Cap Carbon",
        "Explore the coastline",
        "Admire the bay landscapes"
      ]
    },
    tips: {
      fr: [
        "Les sentiers de montagne demandent de bonnes chaussures.",
        "Le littoral peut être venteux : prévoyez une couche supplémentaire.",
        "Respectez les règles des espaces naturels protégés."
      ],
      en: [
        "Mountain trails require good footwear.",
        "The coast can be windy: bring an extra layer.",
        "Respect the rules of protected natural areas."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "2 jours", en: "2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Nature, randonnée, mer", en: "Nature, hiking, sea" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "mountain",
    featured: false,
    popular: true,
    isDemo: true
  },
  {
    id: "jijel",
    slug: "jijel",
    name: { fr: "Jijel", en: "Jijel" },
    regionId: "nord",
    categories: ["plages", "parcs-naturels"],
    short: {
      fr: "Des plages et des falaises le long d'un littoral préservé.",
      en: "Beaches and cliffs along a preserved coastline."
    },
    description: {
      fr: "Jijel séduit par son littoral, ses plages et ses paysages naturels. La région est appréciée pour la baignade, les promenades côtières et la découverte des grottes marines.",
      en: "Jijel charms with its coastline, beaches and natural landscapes. The region is appreciated for swimming, coastal walks and discovering sea caves."
    },
    location: {
      fr: "Littoral nord-est de l'Algérie.",
      en: "North-eastern coast of Algeria."
    },
    attractions: {
      fr: ["Les plages de la région", "Les falaises côtières", "Les grottes marines"],
      en: ["The region's beaches", "Coastal cliffs", "Sea caves"]
    },
    activities: {
      fr: [
        "Baignade et détente",
        "Promenade le long de la côte",
        "Découverte des paysages naturels",
        "Sorties en famille"
      ],
      en: [
        "Swimming and relaxation",
        "Walk along the coast",
        "Discover natural landscapes",
        "Family outings"
      ]
    },
    tips: {
      fr: [
        "Respectez les zones de baignade surveillées.",
        "Emportez de l'eau et une protection solaire.",
        "Certaines plages sont plus accessibles hors des heures de pointe."
      ],
      en: [
        "Respect lifeguarded swimming areas.",
        "Bring water and sun protection.",
        "Some beaches are easier to enjoy outside peak hours."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 à 2 jours", en: "1 to 2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Plage, famille, nature", en: "Beach, family, nature" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "sea",
    featured: false,
    popular: false,
    isDemo: true
  },
  {
    id: "tlemcen",
    slug: "tlemcen",
    name: { fr: "Tlemcen", en: "Tlemcen" },
    regionId: "ouest",
    categories: ["patrimoine-culturel", "sites-historiques", "villes"],
    short: {
      fr: "Une cité historique à l'architecture andalouse et arabo-musulmane.",
      en: "A historic city with Andalusian and Arab-Muslim architecture."
    },
    description: {
      fr: "Tlemcen possède un riche patrimoine architectural et religieux. Mosquées, minarets, remparts et jardins témoignent d'un passé culturel intense dans l'ouest algérien.",
      en: "Tlemcen has a rich architectural and religious heritage. Mosques, minarets, ramparts and gardens reflect an intense cultural past in western Algeria."
    },
    location: {
      fr: "Nord-ouest de l'Algérie, à l'intérieur des terres.",
      en: "North-western Algeria, inland."
    },
    attractions: {
      fr: ["La grande mosquée", "Les remparts historiques", "Les jardins et mausolées"],
      en: ["The great mosque", "Historic ramparts", "Gardens and mausoleums"]
    },
    activities: {
      fr: [
        "Visite du patrimoine religieux",
        "Promenade dans les jardins",
        "Découverte de l'artisanat local",
        "Observation de l'architecture"
      ],
      en: [
        "Visit religious heritage",
        "Walk through the gardens",
        "Discover local crafts",
        "Observe the architecture"
      ]
    },
    tips: {
      fr: [
        "Adoptez une tenue respectueuse pour les lieux de culte.",
        "Renseignez-vous sur les périodes d'ouverture réelles des sites.",
        "Prenez le temps d'observer les détails architecturaux."
      ],
      en: [
        "Dress respectfully for places of worship.",
        "Check actual opening periods for sites.",
        "Take time to observe architectural details."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 à 2 jours", en: "1 to 2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Patrimoine, culture", en: "Heritage, culture" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "heritage",
    featured: false,
    popular: false,
    isDemo: true
  },
  {
    id: "tipaza",
    slug: "tipaza",
    name: { fr: "Tipaza", en: "Tipaza" },
    regionId: "centre",
    categories: ["sites-historiques", "plages", "patrimoine-culturel"],
    short: {
      fr: "Des vestiges romains face à la Méditerranée.",
      en: "Roman remains facing the Mediterranean."
    },
    description: {
      fr: "Tipaza est célèbre pour son site archéologique antique, inscrit au patrimoine mondial, où les ruines romaines côtoient une façade maritime remarquable.",
      en: "Tipaza is famous for its ancient archaeological site, a World Heritage property where Roman ruins meet a remarkable coastline."
    },
    location: {
      fr: "Littoral centre de l'Algérie, à l'ouest d'Alger.",
      en: "Central Algerian coast, west of Algiers."
    },
    attractions: {
      fr: ["Le site archéologique", "Le littoral", "Les vestiges romains"],
      en: ["The archaeological site", "The coastline", "Roman remains"]
    },
    activities: {
      fr: [
        "Visite archéologique",
        "Promenade côtière",
        "Découverte de l'histoire romaine",
        "Photographie des paysages"
      ],
      en: [
        "Archaeological visit",
        "Coastal walk",
        "Discover Roman history",
        "Photograph the landscapes"
      ]
    },
    tips: {
      fr: [
        "Le site est en extérieur : prévoyez chapeau et eau.",
        "Respectez les zones protégées et ne touchez pas aux vestiges.",
        "Vérifiez les conditions d'accès auprès des sources officielles."
      ],
      en: [
        "The site is outdoors: bring a hat and water.",
        "Respect protected areas and do not touch the remains.",
        "Check access conditions with official sources."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 jour", en: "1 day" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Archéologie, littoral", en: "Archaeology, coast" }
      }
    ],
    sources: [unesco("193", "Tipaza")],
    coordinates: null,
    visual: "coast",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "ghardaia",
    slug: "ghardaia",
    name: { fr: "Ghardaïa", en: "Ghardaïa" },
    regionId: "sud",
    categories: ["desert", "patrimoine-culturel", "villes"],
    short: {
      fr: "La vallée du M'Zab et son architecture oasienne unique.",
      en: "The M'Zab valley and its unique oasis architecture."
    },
    description: {
      fr: "Ghardaïa est le cœur de la vallée du M'Zab, ensemble urbain oasien inscrit au patrimoine mondial. Ses ksour, ses palmeraies et son architecture adaptée au désert fascinent les visiteurs.",
      en: "Ghardaïa is the heart of the M'Zab valley, a World Heritage oasis settlement. Its ksour, palm groves and desert-adapted architecture fascinate visitors."
    },
    location: {
      fr: "Nord du Sahara algérien, dans la vallée du M'Zab.",
      en: "Northern Algerian Sahara, in the M'Zab valley."
    },
    attractions: {
      fr: ["La vallée du M'Zab", "Les ksour", "Les palmeraies"],
      en: ["The M'Zab valley", "The ksour", "The palm groves"]
    },
    activities: {
      fr: [
        "Découverte de l'architecture oasienne",
        "Promenade dans les palmeraies",
        "Visite des ksour",
        "Observation des paysages sahariens"
      ],
      en: [
        "Discover oasis architecture",
        "Walk through palm groves",
        "Visit the ksour",
        "Observe Saharan landscapes"
      ]
    },
    tips: {
      fr: [
        "Le climat est aride : hydratez-vous régulièrement.",
        "Respectez la vie locale et les traditions des communautés.",
        "Les écarts de température peuvent être importants entre jour et nuit."
      ],
      en: [
        "The climate is arid: keep hydrated.",
        "Respect local life and community traditions.",
        "Temperature differences between day and night can be significant."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "2 jours", en: "2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Désert, patrimoine, culture", en: "Desert, heritage, culture" }
      }
    ],
    sources: [unesco("188", "Vallée du M'Zab")],
    coordinates: null,
    visual: "desert",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "timimoun",
    slug: "timimoun",
    name: { fr: "Timimoun", en: "Timimoun" },
    regionId: "sud",
    categories: ["desert", "patrimoine-culturel", "villes"],
    short: {
      fr: "La perle rouge du Gourara, entre ksour, palmeraies et dunes.",
      en: "The red pearl of Gourara, between ksour, palm groves and dunes."
    },
    description: {
      fr: "Timimoun, surnommée la « perle rouge du Gourara », se distingue par son architecture ocre, ses ksour et ses palmeraies. La ville constitue une porte d'entrée vers les paysages sahariens de la région d'Adrar.",
      en: "Timimoun, known as the “red pearl of Gourara”, stands out for its ochre architecture, ksour and palm groves. The town is a gateway to the Saharan landscapes of the Adrar region."
    },
    location: {
      fr: "Nord-ouest du Sahara algérien, dans la région d'Adrar.",
      en: "North-western Algerian Sahara, in the Adrar region."
    },
    attractions: {
      fr: ["Les ksour de la région", "Les palmeraies", "Les paysages du Gourara"],
      en: ["The region's ksour", "The palm groves", "The landscapes of Gourara"]
    },
    activities: {
      fr: [
        "Découverte de l'architecture oasienne",
        "Promenade dans les palmeraies",
        "Observation des paysages sahariens",
        "Rencontre avec les traditions locales"
      ],
      en: [
        "Discover oasis architecture",
        "Walk through the palm groves",
        "Observe Saharan landscapes",
        "Encounter local traditions"
      ]
    },
    tips: {
      fr: [
        "Le climat est aride : hydratez-vous régulièrement.",
        "Respectez les ksour et les modes de vie locaux.",
        "Prévoyez une protection contre le soleil et les écarts de température."
      ],
      en: [
        "The climate is arid: keep hydrated.",
        "Respect the ksour and local ways of life.",
        "Bring protection against sun and temperature swings."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "2 à 3 jours", en: "2 to 3 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Désert, patrimoine, culture", en: "Desert, heritage, culture" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "desert",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "djanet",
    slug: "djanet",
    name: { fr: "Djanet", en: "Djanet" },
    regionId: "sahara",
    categories: ["desert", "parcs-naturels", "patrimoine-culturel"],
    short: {
      fr: "La porte du Tassili n'Ajjer et de ses paysages lunaires.",
      en: "Gateway to Tassili n'Ajjer and its lunar landscapes."
    },
    description: {
      fr: "Djanet est la porte d'entrée du Tassili n'Ajjer, vaste plateau gréseux connu pour ses formations rocheuses et son art rupestre préhistorique, inscrit au patrimoine mondial.",
      en: "Djanet is the gateway to Tassili n'Ajjer, a vast sandstone plateau known for its rock formations and prehistoric rock art, a World Heritage property."
    },
    location: {
      fr: "Extrême sud-est du Sahara algérien.",
      en: "Far south-eastern Algerian Sahara."
    },
    attractions: {
      fr: ["Le Tassili n'Ajjer", "L'art rupestre", "Les formations rocheuses"],
      en: ["Tassili n'Ajjer", "Rock art", "Rock formations"]
    },
    activities: {
      fr: [
        "Excursions dans le Tassili",
        "Découverte de l'art rupestre",
        "Bivouac dans le désert",
        "Photographie des paysages"
      ],
      en: [
        "Excursions in Tassili",
        "Discover rock art",
        "Desert bivouac",
        "Photograph the landscapes"
      ]
    },
    tips: {
      fr: [
        "Un accompagnement local est fortement recommandé pour le désert.",
        "Prévoyez des vêtements adaptés aux écarts de température.",
        "Renseignez-vous sur les autorisations et conditions d'accès officielles."
      ],
      en: [
        "Local guidance is strongly recommended in the desert.",
        "Bring clothing suited to temperature swings.",
        "Check official permits and access conditions."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "3 à 5 jours", en: "3 to 5 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Aventure, désert, patrimoine", en: "Adventure, desert, heritage" }
      }
    ],
    sources: [unesco("179", "Tassili n'Ajjer")],
    coordinates: null,
    visual: "desert",
    featured: true,
    popular: true,
    isDemo: true
  },
  {
    id: "tamanrasset",
    slug: "tamanrasset",
    name: { fr: "Tamanrasset", en: "Tamanrasset" },
    regionId: "sahara",
    categories: ["desert", "montagnes", "parcs-naturels"],
    short: {
      fr: "Le Hoggar et l'Assekrem, au cœur du Sahara.",
      en: "The Hoggar and Assekrem, in the heart of the Sahara."
    },
    description: {
      fr: "Tamanrasset est le point de départ pour découvrir le massif du Hoggar et l'Assekrem, hauts lieux du Sahara algérien réputés pour leurs paysages volcaniques et leurs levers de soleil.",
      en: "Tamanrasset is the starting point to discover the Hoggar massif and Assekrem, landmarks of the Algerian Sahara known for volcanic landscapes and sunrise views."
    },
    location: {
      fr: "Sud du Sahara algérien, dans le massif du Hoggar.",
      en: "Southern Algerian Sahara, in the Hoggar massif."
    },
    attractions: {
      fr: ["Le massif du Hoggar", "L'Assekrem", "Les paysages volcaniques"],
      en: ["The Hoggar massif", "Assekrem", "Volcanic landscapes"]
    },
    activities: {
      fr: [
        "Randonnée dans le Hoggar",
        "Lever de soleil à l'Assekrem",
        "Découverte des paysages sahariens",
        "Rencontre avec les cultures locales"
      ],
      en: [
        "Hike in the Hoggar",
        "Sunrise at Assekrem",
        "Discover Saharan landscapes",
        "Meet local cultures"
      ]
    },
    tips: {
      fr: [
        "L'altitude peut être ressentie : adaptez votre rythme.",
        "Le froid nocturne est possible : prévoyez des vêtements chauds.",
        "Faites appel à des guides locaux pour les itinéraires sahariens."
      ],
      en: [
        "Altitude can be felt: adapt your pace.",
        "Nights can be cold: bring warm clothing.",
        "Use local guides for Saharan itineraries."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "3 à 5 jours", en: "3 to 5 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Aventure, montagne, désert", en: "Adventure, mountain, desert" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "mountain",
    featured: false,
    popular: true,
    isDemo: true
  },
  {
    id: "setif",
    slug: "setif",
    name: { fr: "Sétif", en: "Sétif" },
    regionId: "est",
    categories: ["sites-historiques", "patrimoine-culturel", "villes"],
    short: {
      fr: "Une ville des hauts plateaux au patrimoine historique.",
      en: "A high-plateau city with historical heritage."
    },
    description: {
      fr: "Sétif, située sur les hauts plateaux, abrite un patrimoine historique notable et constitue une base pour découvrir les sites antiques de la région, dont Djémila.",
      en: "Sétif, on the high plateaus, has notable historical heritage and is a base for discovering the region's ancient sites, including Djémila."
    },
    location: {
      fr: "Est de l'Algérie, sur les hauts plateaux.",
      en: "Eastern Algeria, on the high plateaus."
    },
    attractions: {
      fr: ["Le patrimoine urbain", "Les sites antiques de la région", "Le musée local"],
      en: ["Urban heritage", "Regional ancient sites", "The local museum"]
    },
    activities: {
      fr: [
        "Découverte du patrimoine",
        "Excursion vers les sites antiques",
        "Visite culturelle",
        "Observation de l'architecture"
      ],
      en: [
        "Discover heritage",
        "Excursion to ancient sites",
        "Cultural visit",
        "Observe the architecture"
      ]
    },
    tips: {
      fr: [
        "Sétif peut servir de base pour explorer les alentours.",
        "Le climat des hauts plateaux peut être frais : prévoyez une couche.",
        "Vérifiez les horaires réels des musées et sites."
      ],
      en: [
        "Sétif can be a base for exploring the surroundings.",
        "High-plateau weather can be cool: bring a layer.",
        "Check actual museum and site opening hours."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 à 2 jours", en: "1 to 2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Histoire, patrimoine", en: "History, heritage" }
      }
    ],
    sources: [unesco("191", "Djémila")],
    coordinates: null,
    visual: "heritage",
    featured: false,
    popular: false,
    isDemo: true
  },
  {
    id: "annaba",
    slug: "annaba",
    name: { fr: "Annaba", en: "Annaba" },
    regionId: "est",
    categories: ["plages", "patrimoine-culturel", "villes"],
    short: {
      fr: "Un littoral attachant, entre mer et vestiges antiques.",
      en: "An endearing coastline, between sea and ancient remains."
    },
    description: {
      fr: "Annaba combine plages, promenades maritimes et patrimoine antique. La ville est une étape agréable pour découvrir le littoral de l'est algérien.",
      en: "Annaba combines beaches, seaside walks and ancient heritage. The city is a pleasant stop for discovering eastern Algeria's coastline."
    },
    location: {
      fr: "Littoral nord-est de l'Algérie.",
      en: "North-eastern coast of Algeria."
    },
    attractions: {
      fr: ["Le littoral", "Les vestiges antiques", "Le patrimoine urbain"],
      en: ["The coastline", "Ancient remains", "Urban heritage"]
    },
    activities: {
      fr: [
        "Promenade en bord de mer",
        "Découverte du patrimoine",
        "Détente sur les plages",
        "Visite culturelle"
      ],
      en: [
        "Seaside walk",
        "Discover heritage",
        "Relax on the beaches",
        "Cultural visit"
      ]
    },
    tips: {
      fr: [
        "La ville est agréable à découvrir à pied le long du littoral.",
        "Respectez les consignes de baignade.",
        "Renseignez-vous localement sur l'accès aux sites."
      ],
      en: [
        "The city is pleasant to explore on foot along the coast.",
        "Follow swimming safety instructions.",
        "Check locally for site access."
      ]
    },
    usefulInfo: [
      {
        label: { fr: "Durée conseillée", en: "Suggested length" },
        value: { fr: "1 à 2 jours", en: "1 to 2 days" }
      },
      {
        label: { fr: "Profil de voyageur", en: "Traveller profile" },
        value: { fr: "Mer, histoire, détente", en: "Sea, history, relaxation" }
      }
    ],
    sources: [unescoDz],
    coordinates: null,
    visual: "sea",
    featured: false,
    popular: false,
    isDemo: true
  }
];

export const destinationBySlug = destinations.reduce(
  (acc, destination) => {
    acc[destination.slug] = destination;
    return acc;
  },
  {} as Record<string, Destination>
);

export function getSimilarDestinations(
  destination: Destination,
  limit = 3
): Destination[] {
  return destinations
    .filter((item) => item.id !== destination.id)
    .map((item) => {
      let score = 0;
      if (item.regionId === destination.regionId) score += 2;
      score += item.categories.filter((c) =>
        destination.categories.includes(c)
      ).length;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}
