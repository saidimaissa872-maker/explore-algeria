"use client";

import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Icon, { type IconName } from "@/components/ui/Icon";
import DemoBadge from "@/components/ui/DemoBadge";
import { useLanguage } from "@/components/providers/AppProviders";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { experiencePhoto } from "@/data/photos";

const icons: Record<string, IconName> = {
  balneaire: "waves",
  randonnees: "mountain",
  saharien: "sun",
  camping: "tree",
  "culture-decouverte": "landmark",
  gastronomie: "sparkles",
  historique: "landmark",
  aventure: "compass"
};

export default function ExperiencesContent() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {experiences.map((experience, index) => {
        const related = destinations
          .filter((destination) =>
            destination.categories.some((category) =>
              experience.categories.includes(category)
            )
          )
          .slice(0, 3);

        return (
          <article
            key={experience.id}
            id={experience.id}
            className="scroll-mt-32 overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-forest/5"
          >
            <div className="relative h-48 overflow-hidden">
              <Photo
                photoKey={experiencePhoto[experience.id] ?? "alger"}
                variant={experience.visual}
                seed={experience.id}
                instance={`experience-${index}`}
                alt={experience.title[lang]}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/55 to-transparent" />
              <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-white/90 text-forest shadow-soft">
                <Icon name={icons[experience.id] ?? "compass"} size={20} />
              </span>
              <div className="absolute bottom-4 left-4">
                <DemoBadge label={t.common.demoBadge} tone="light" />
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-xl font-semibold text-forest">
                {experience.title[lang]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {experience.description[lang]}
              </p>

              <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {t.experiences.related}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {related.map((destination) => (
                  <Link
                    key={destination.slug}
                    href={`/destinations/${destination.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest/10 bg-beige-light px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-forest"
                  >
                    <Icon name="map-pin" size={12} className="text-gold-600" />
                    {destination.name[lang]}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
