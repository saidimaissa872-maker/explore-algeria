import type { Localized, PhotoMeta, RegionId } from "@/types";

export const photos: Record<string, PhotoMeta> = {
  alger: {
    author: "SEBA Abdouellah",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:La_casbah_d%27Alger.jpg"
  },
  "alger-night": {
    author: "toufik Lerari",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bay_of_Algiers_by_night.jpg"
  },
  oran: {
    author: "Benba.d.mourad",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:ORAN_City_%26_Coast.jpg"
  },
  constantine: {
    author: "Bernard Gagnon",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Pont_des_Chutes_(Constantine)_04.jpg"
  },
  bejaia: {
    author: "Ibnibnbattuta",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Les_Aiguades,_Bejaia.jpg"
  },
  jijel: {
    author: "Adnane b1828",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jijel_beaches.jpg"
  },
  tlemcen: {
    author: "Bernard Gagnon",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mansourah_Mosque_01.jpg",
    position: "center 35%"
  },
  tipaza: {
    author: "Dreams",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Roman_Ruins_of_Tipaza.jpg"
  },
  ghardaia: {
    author: "Camille Gillet",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ghardaia_depuis_Melika.jpg"
  },
  djanet: {
    author: "Tello achraf wall",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Tikoubaouine,_Djanet_Tassili_Najjer_Djanet.jpg",
    position: "center 40%"
  },
  tamanrasset: {
    author: "Rachid Hamatou",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sunrise_Over_the_Assekrem_Peaks_%E2%80%94_Hoggar_Mountains,_Algeria.jpg"
  },
  setif: {
    author: "Bernard Gagnon",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Citadelle_Byzantine_de_S%C3%A9tif_02.jpg"
  },
  annaba: {
    author: "Nora Mahfouf",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Annaba,_Alg%C3%A9rie.jpg"
  },
  timimoun: {
    author: "BEN HAMMADI NOUREDDINE",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:KASR_AGLAD_TIMIMOUN_ADRAR_001.jpg"
  },
  "timimoun-palmeraie": {
    author: "LBM1948",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Palmeral_Timimoun_1.jpg"
  },
  "culture-couscous": {
    author: "Laurhim",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Couscous_(74111).jpg"
  },
  "culture-artisanat": {
    author: "Angeline A. van Achterberg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:ASC_Leiden_-_van_Achterberg_Collection_-_13_-_56_-_Une_jeune_femme_tisse_un_tapis_avec_des_fils_verticaux_-_Djelfa,_Alg%C3%A9rie_-_Avril-mai_1981.jpg"
  },
  "culture-musique": {
    author: "Amine loua",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Man_playing_Gasba_(Medea,_Algeria).jpg",
    position: "center 30%"
  },
  "culture-traditions": {
    author: "Muhammed amine benloulou",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Male_traditional_clothing_of_Mzab.jpg",
    position: "center 25%"
  }
};

export const photoLabels: Record<string, Localized> = {
  alger: { fr: "Casbah d'Alger", en: "Kasbah of Algiers" },
  "alger-night": { fr: "Baie d'Alger de nuit", en: "Algiers Bay at night" },
  oran: { fr: "Oran, ville et côte", en: "Oran, city and coast" },
  constantine: { fr: "Pont des Chutes, Constantine", en: "Pont des Chutes, Constantine" },
  bejaia: { fr: "Les Aiguades, Béjaïa", en: "Les Aiguades, Béjaïa" },
  jijel: { fr: "Plages de Jijel", en: "Jijel beaches" },
  tlemcen: { fr: "Mosquée de Mansourah, Tlemcen", en: "Mansourah Mosque, Tlemcen" },
  tipaza: { fr: "Ruines romaines de Tipaza", en: "Roman ruins of Tipaza" },
  ghardaia: { fr: "Ghardaïa depuis Melika", en: "Ghardaïa seen from Melika" },
  djanet: { fr: "Tikoubaouine, Tassili n'Ajjer", en: "Tikoubaouine, Tassili n'Ajjer" },
  tamanrasset: { fr: "Lever de soleil sur l'Assekrem", en: "Sunrise over Assekrem" },
  setif: { fr: "Citadelle byzantine de Sétif", en: "Byzantine citadel of Sétif" },
  annaba: { fr: "Annaba", en: "Annaba" },
  timimoun: { fr: "Ksar Aglad, Timimoun", en: "Ksar Aglad, Timimoun" },
  "timimoun-palmeraie": { fr: "Palmeraie de Timimoun", en: "Timimoun palm grove" },
  "culture-couscous": { fr: "Couscous algérien", en: "Algerian couscous" },
  "culture-artisanat": { fr: "Tissage d'un tapis, Djelfa", en: "Carpet weaving, Djelfa" },
  "culture-musique": { fr: "Musicien de gasba, Médéa", en: "Gasba player, Médéa" },
  "culture-traditions": { fr: "Vêtement traditionnel du M'Zab", en: "Traditional M'Zab clothing" }
};

export const regionPhoto: Record<RegionId, string> = {
  nord: "jijel",
  est: "constantine",
  ouest: "oran",
  centre: "alger",
  sud: "ghardaia",
  sahara: "tamanrasset"
};

export const experiencePhoto: Record<string, string> = {
  balneaire: "jijel",
  randonnees: "bejaia",
  saharien: "djanet",
  camping: "timimoun-palmeraie",
  "culture-decouverte": "alger",
  gastronomie: "culture-couscous",
  historique: "tipaza",
  aventure: "tamanrasset"
};

export const culturePhoto: Record<string, string> = {
  gastronomie: "culture-couscous",
  traditions: "culture-traditions",
  artisanat: "culture-artisanat",
  architecture: "ghardaia",
  musique: "culture-musique",
  "patrimoine-historique": "tipaza",
  monuments: "alger"
};

export const homePhoto = {
  hero: "alger-night",
  nature: "tamanrasset",
  natureSecondary: "djanet",
  gastronomy: "culture-couscous",
  about: "tipaza"
} as const;

export const photoEntries = Object.entries(photos);

export function photoMeta(key: string): PhotoMeta | undefined {
  return photos[key];
}
