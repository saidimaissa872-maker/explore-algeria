import type { CultureEntry } from "@/types";

export const culture: CultureEntry[] = [
  {
    id: "gastronomie",
    title: { fr: "Gastronomie algérienne", en: "Algerian gastronomy" },
    description: {
      fr: "La cuisine algérienne reflète la diversité du pays : influences méditerranéennes, berbères, arabo-andalouses et sahariennes. Épices, semoule, légumes, poissons et pâtisseries au miel composent un patrimoine culinaire vivant.",
      en: "Algerian cuisine reflects the country's diversity: Mediterranean, Berber, Arab-Andalusian and Saharan influences. Spices, semolina, vegetables, fish and honey pastries make up a living culinary heritage."
    },
    highlights: {
      fr: ["Couscous", "Tajines et plats mijotés", "Pâtisseries traditionnelles", "Thé et café"],
      en: ["Couscous", "Tajines and slow-cooked dishes", "Traditional pastries", "Tea and coffee"]
    },
    visual: "heritage"
  },
  {
    id: "traditions",
    title: { fr: "Traditions", en: "Traditions" },
    description: {
      fr: "Les traditions algériennes se transmettent dans les fêtes, les repas partagés, les vêtements et les rituels familiaux. Chaque région possède ses propres coutumes et son calendrier festif.",
      en: "Algerian traditions are passed on through celebrations, shared meals, clothing and family rituals. Each region has its own customs and festive calendar."
    },
    highlights: {
      fr: ["Fêtes familiales", "Art de la table", "Vêtements traditionnels", "Hospitalité"],
      en: ["Family celebrations", "Table culture", "Traditional clothing", "Hospitality"]
    },
    visual: "heritage"
  },
  {
    id: "artisanat",
    title: { fr: "Artisanat", en: "Crafts" },
    description: {
      fr: "Tapis, poteries, bijoux, cuir, dinanderie et tissages : l'artisanat algérien est riche de savoir-faire régionaux transmis de génération en génération.",
      en: "Rugs, pottery, jewellery, leather, metalwork and weaving: Algerian crafts are rich in regional know-how passed down through generations."
    },
    highlights: {
      fr: ["Tapis et tissages", "Poteries", "Bijoux", "Dinanderie"],
      en: ["Rugs and weaving", "Pottery", "Jewellery", "Metalwork"]
    },
    visual: "heritage"
  },
  {
    id: "architecture",
    title: { fr: "Architecture", en: "Architecture" },
    description: {
      fr: "Des médinas aux ksour sahariens, l'architecture algérienne s'adapte au climat et aux matériaux locaux. Maisons à patio, arcs, coupoles et remparts racontent une histoire de rencontres.",
      en: "From medinas to Saharan ksour, Algerian architecture adapts to climate and local materials. Patio houses, arches, domes and ramparts tell a story of encounters."
    },
    highlights: {
      fr: ["Médinas et Casbah", "Ksour sahariens", "Patios et arcs", "Remparts"],
      en: ["Medinas and Kasbahs", "Saharan ksour", "Patios and arches", "Ramparts"]
    },
    visual: "heritage"
  },
  {
    id: "musique",
    title: { fr: "Musique", en: "Music" },
    description: {
      fr: "La musique accompagne la vie sociale algérienne : chaâbi, andalou, raï, gnawa, musiques berbères et sahariennes. Chaque style possède ses instruments et ses rythmes.",
      en: "Music accompanies Algerian social life: chaâbi, Andalusian, raï, gnawa, Berber and Saharan music. Each style has its own instruments and rhythms."
    },
    highlights: {
      fr: ["Chaâbi", "Musique andalouse", "Raï", "Musiques sahariennes"],
      en: ["Chaâbi", "Andalusian music", "Raï", "Saharan music"]
    },
    visual: "heritage"
  },
  {
    id: "patrimoine-historique",
    title: { fr: "Patrimoine historique", en: "Historical heritage" },
    description: {
      fr: "L'Algérie conserve des traces de nombreuses civilisations : sites préhistoriques, cités romaines, héritages arabo-musulmans et ottomans. Plusieurs sont reconnus au niveau international.",
      en: "Algeria preserves traces of many civilisations: prehistoric sites, Roman cities, Arab-Muslim and Ottoman heritage. Several are internationally recognised."
    },
    highlights: {
      fr: ["Sites préhistoriques", "Cités romaines", "Patrimoine islamique", "Héritage ottoman"],
      en: ["Prehistoric sites", "Roman cities", "Islamic heritage", "Ottoman legacy"]
    },
    visual: "heritage"
  },
  {
    id: "monuments",
    title: { fr: "Monuments et sites archéologiques", en: "Monuments and archaeological sites" },
    description: {
      fr: "La Casbah d'Alger, Tipaza, Djémila, la vallée du M'Zab ou le Tassili n'Ajjer sont des repères majeurs. Leur découverte doit se faire dans le respect des sites et des communautés locales.",
      en: "The Kasbah of Algiers, Tipaza, Djémila, the M'Zab valley and Tassili n'Ajjer are major landmarks. They should be discovered with respect for the sites and local communities."
    },
    highlights: {
      fr: ["Casbah d'Alger", "Tipaza", "Djémila", "Tassili n'Ajjer"],
      en: ["Kasbah of Algiers", "Tipaza", "Djémila", "Tassili n'Ajjer"]
    },
    visual: "heritage"
  }
];
