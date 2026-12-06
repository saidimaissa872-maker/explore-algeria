import type { Region, RegionId } from "@/types";

export const regions: Region[] = [
  {
    id: "nord",
    name: { fr: "Nord de l'Algérie", en: "Northern Algeria" },
    short: { fr: "Littoral méditerranéen", en: "Mediterranean coastline" },
    description: {
      fr: "Le nord longe la Méditerranée sur plus de 1 000 km. Plages, caps rocheux, villes portuaires et massifs boisés composent une façade maritime riche en paysages et en culture.",
      en: "The north runs along the Mediterranean for more than 1,000 km. Beaches, rocky capes, port cities and wooded massifs form a coastline rich in landscapes and culture."
    },
    visual: "coast"
  },
  {
    id: "est",
    name: { fr: "Est algérien", en: "Eastern Algeria" },
    short: { fr: "Hauts plateaux et patrimoine", en: "High plateaus and heritage" },
    description: {
      fr: "De Constantine à Annaba en passant par Sétif, l'est conjugue villes historiques, montagnes, plaines fertiles et patrimoine architectural remarquable.",
      en: "From Constantine to Annaba via Sétif, the east combines historic cities, mountains, fertile plains and remarkable architectural heritage."
    },
    visual: "heritage"
  },
  {
    id: "ouest",
    name: { fr: "Ouest algérien", en: "Western Algeria" },
    short: { fr: "Villes et traditions", en: "Cities and traditions" },
    description: {
      fr: "L'ouest algérien mêle influences méditerranéennes et intérieures, avec des villes comme Oran et Tlemcen, des plaines agricoles et une riche tradition musicale.",
      en: "Western Algeria blends Mediterranean and inland influences, with cities such as Oran and Tlemcen, agricultural plains and a rich musical tradition."
    },
    visual: "city"
  },
  {
    id: "centre",
    name: { fr: "Centre", en: "Central Algeria" },
    short: { fr: "Capitale et littoral", en: "Capital and coastline" },
    description: {
      fr: "Le centre abrite Alger, sa baie et sa Casbah, ainsi que le littoral de Tipaza aux vestiges romains. C'est un carrefour historique et culturel du pays.",
      en: "The centre is home to Algiers, its bay and Kasbah, as well as the Tipaza coastline with its Roman remains. It is a historic and cultural crossroads of the country."
    },
    visual: "city"
  },
  {
    id: "sud",
    name: { fr: "Sud", en: "South" },
    short: { fr: "Oasis et M'Zab", en: "Oases and M'Zab" },
    description: {
      fr: "Portes du Sahara, les régions du sud abritent des oasis, des palmeraies et l'architecture unique de la vallée du M'Zab, entre désert et ksour.",
      en: "Gateway to the Sahara, the southern regions host oases, palm groves and the unique architecture of the M'Zab valley, between desert and ksour."
    },
    visual: "desert"
  },
  {
    id: "sahara",
    name: { fr: "Sahara", en: "Sahara" },
    short: { fr: "Grands espaces", en: "Wide open spaces" },
    description: {
      fr: "Le Sahara algérien déploie des paysages parmi les plus spectaculaires au monde : Tassili n'Ajjer, Hoggar, dunes, canyons et art rupestre millénaire.",
      en: "The Algerian Sahara unfolds some of the world's most spectacular landscapes: Tassili n'Ajjer, Hoggar, dunes, canyons and millennia-old rock art."
    },
    visual: "desert"
  }
];

export const regionById: Record<RegionId, Region> = regions.reduce(
  (acc, region) => {
    acc[region.id] = region;
    return acc;
  },
  {} as Record<RegionId, Region>
);
