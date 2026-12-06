import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "balneaire",
    title: { fr: "Tourisme balnéaire", en: "Seaside tourism" },
    description: {
      fr: "Profitez du littoral méditerranéen, des plages de sable et des criques rocheuses, de l'ouest à l'est du pays.",
      en: "Enjoy the Mediterranean coastline, sandy beaches and rocky coves, from west to east."
    },
    categories: ["plages"],
    visual: "sea"
  },
  {
    id: "randonnees",
    title: { fr: "Randonnées", en: "Hiking" },
    description: {
      fr: "Parcourez les massifs du nord, les hauts plateaux et les reliefs sahariens à pied.",
      en: "Trek through northern massifs, high plateaus and Saharan reliefs on foot."
    },
    categories: ["montagnes", "parcs-naturels"],
    visual: "mountain"
  },
  {
    id: "saharien",
    title: { fr: "Tourisme saharien", en: "Saharan tourism" },
    description: {
      fr: "Découvrez dunes, plateaux gréseux, oasis et nuitées sous les étoiles.",
      en: "Discover dunes, sandstone plateaus, oases and nights under the stars."
    },
    categories: ["desert"],
    visual: "desert"
  },
  {
    id: "camping",
    title: { fr: "Camping", en: "Camping" },
    description: {
      fr: "Vivez la nature au plus près, en famille ou entre amis, dans des cadres préservés.",
      en: "Experience nature up close, with family or friends, in preserved settings."
    },
    categories: ["parcs-naturels", "montagnes"],
    visual: "nature"
  },
  {
    id: "culture-decouverte",
    title: { fr: "Découverte culturelle", en: "Cultural discovery" },
    description: {
      fr: "Villes historiques, médinas, artisanat et traditions vivantes à rencontrer.",
      en: "Historic cities, medinas, crafts and living traditions to encounter."
    },
    categories: ["patrimoine-culturel", "villes"],
    visual: "heritage"
  },
  {
    id: "gastronomie",
    title: { fr: "Gastronomie", en: "Gastronomy" },
    description: {
      fr: "Un patrimoine culinaire riche, entre saveurs méditerranéennes et sahariennes.",
      en: "A rich culinary heritage, between Mediterranean and Saharan flavours."
    },
    categories: ["villes", "patrimoine-culturel"],
    visual: "heritage"
  },
  {
    id: "historique",
    title: { fr: "Tourisme historique", en: "Historical tourism" },
    description: {
      fr: "Vestiges romains, citadelles, mosquées et sites archéologiques majeurs.",
      en: "Roman remains, citadels, mosques and major archaeological sites."
    },
    categories: ["sites-historiques", "patrimoine-culturel"],
    visual: "heritage"
  },
  {
    id: "aventure",
    title: { fr: "Aventure et exploration", en: "Adventure and exploration" },
    description: {
      fr: "Grands espaces, trekking, bivouacs et itinéraires hors des sentiers battus.",
      en: "Wide open spaces, trekking, bivouacs and off-the-beaten-track itineraries."
    },
    categories: ["desert", "montagnes", "parcs-naturels"],
    visual: "desert"
  }
];
