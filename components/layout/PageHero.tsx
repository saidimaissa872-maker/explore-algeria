"use client";

import { useLanguage } from "@/components/providers/AppProviders";
import type { Dictionary } from "@/lib/i18n";
import type { Localized } from "@/types";

export type PageKey =
  | "destinations"
  | "regions"
  | "experiences"
  | "culture"
  | "planner"
  | "favorites"
  | "about"
  | "contact";

const kickers: Record<PageKey, Localized> = {
  destinations: { fr: "Explore Algeria · Catalogue", en: "Explore Algeria · Catalogue" },
  regions: { fr: "Le territoire", en: "The territory" },
  experiences: { fr: "Vivre l'Algérie", en: "Live Algeria" },
  culture: { fr: "Patrimoine", en: "Heritage" },
  planner: { fr: "Organiser", en: "Plan" },
  favorites: { fr: "Votre sélection", en: "Your selection" },
  about: { fr: "Explore Algeria", en: "Explore Algeria" },
  contact: { fr: "Contact", en: "Contact" }
};

function getContent(t: Dictionary, page: PageKey): { title: string; subtitle: string } {
  switch (page) {
    case "destinations":
      return { title: t.destinations.title, subtitle: t.destinations.subtitle };
    case "regions":
      return { title: t.regions.title, subtitle: t.regions.subtitle };
    case "experiences":
      return { title: t.experiences.title, subtitle: t.experiences.subtitle };
    case "culture":
      return { title: t.culture.title, subtitle: t.culture.subtitle };
    case "planner":
      return { title: t.planner.title, subtitle: t.planner.subtitle };
    case "favorites":
      return { title: t.favorites.title, subtitle: t.favorites.subtitle };
    case "about":
      return { title: t.about.title, subtitle: t.about.subtitle };
    case "contact":
      return { title: t.contact.title, subtitle: t.contact.subtitle };
    default:
      return { title: "", subtitle: "" };
  }
}

export default function PageHero({
  page,
  chips
}: {
  page: PageKey;
  chips?: { href: string; label: Localized }[];
}) {
  const { t, lang } = useLanguage();
  const content = getContent(t, page);

  return (
    <section className="relative overflow-hidden bg-forest text-beige-light">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(197,160,74,0.22),transparent_45%)]" />
      <div className="container-px relative py-16 sm:py-20">
        <p className="eyebrow text-gold-200">{kickers[page][lang]}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">
          {content.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-beige/80">
          {content.subtitle}
        </p>
        {chips && chips.length > 0 ? (
          <div className="mt-7 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <a
                key={chip.href}
                href={chip.href}
                className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm text-beige/85 backdrop-blur transition-colors hover:border-gold/60 hover:text-gold-200"
              >
                {chip.label[lang]}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
