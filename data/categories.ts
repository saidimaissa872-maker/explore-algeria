import type { CategoryId, Lang, Localized } from "@/types";

export const categories: { id: CategoryId; name: Localized }[] = [
  { id: "plages", name: { fr: "Plages", en: "Beaches" } },
  { id: "montagnes", name: { fr: "Montagnes", en: "Mountains" } },
  { id: "desert", name: { fr: "Désert", en: "Desert" } },
  {
    id: "sites-historiques",
    name: { fr: "Sites historiques", en: "Historical sites" }
  },
  {
    id: "patrimoine-culturel",
    name: { fr: "Patrimoine culturel", en: "Cultural heritage" }
  },
  { id: "villes", name: { fr: "Villes", en: "Cities" } },
  { id: "parcs-naturels", name: { fr: "Parcs naturels", en: "Nature parks" } }
];

export const categoryById = categories.reduce(
  (acc, category) => {
    acc[category.id] = category;
    return acc;
  },
  {} as Record<CategoryId, { id: CategoryId; name: Localized }>
);

export function categoryLabel(id: CategoryId, lang: Lang): string {
  return categoryById[id].name[lang];
}
