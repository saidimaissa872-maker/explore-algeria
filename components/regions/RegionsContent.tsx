"use client";

import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Icon from "@/components/ui/Icon";
import DemoBadge from "@/components/ui/DemoBadge";
import { useLanguage } from "@/components/providers/AppProviders";
import { destinations } from "@/data/destinations";
import { regions } from "@/data/regions";
import { regionPhoto } from "@/data/photos";

export default function RegionsContent() {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-12">
      {regions.map((region, index) => {
        const regionDestinations = destinations.filter(
          (destination) => destination.regionId === region.id
        );
        const reversed = index % 2 === 1;
        return (
          <section
            key={region.id}
            id={region.id}
            className="scroll-mt-32 overflow-hidden rounded-4xl bg-white shadow-card ring-1 ring-forest/5"
          >
            <div className="grid lg:grid-cols-2">
              <div
                className={`relative min-h-[260px] lg:min-h-full ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <Photo
                  photoKey={regionPhoto[region.id]}
                  variant={region.visual}
                  seed={region.id}
                  instance="region-page"
                  alt={region.name[lang]}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 to-transparent lg:bg-gradient-to-r" />
                <span className="absolute left-5 top-5 badge bg-beige-light/90 text-forest backdrop-blur">
                  {regionDestinations.length} {t.common.destinationsCount}
                </span>
              </div>

              <div className="p-6 sm:p-9">
                <p className="eyebrow">{region.short[lang]}</p>
                <h2 className="mt-2 text-3xl font-semibold text-forest">
                  {region.name[lang]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {region.description[lang]}
                </p>

                <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {t.regions.destinationsIn}
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {regionDestinations.map((destination) => (
                    <li key={destination.slug}>
                      <Link
                        href={`/destinations/${destination.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-2xl border border-forest/10 bg-beige-light px-4 py-3 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-white"
                      >
                        <span className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                          {destination.name[lang]}
                        </span>
                        <Icon
                          name="arrow-right"
                          size={15}
                          className="text-gold-600 transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                  {regionDestinations.length === 0 ? (
                    <li className="text-sm text-muted">
                      {lang === "fr"
                        ? "Aucune destination de démonstration pour cette région."
                        : "No demo destination for this region yet."}
                    </li>
                  ) : null}
                </ul>

                <div className="mt-6">
                  <DemoBadge label={t.common.demoBadge} />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <div className="flex justify-center pt-2">
        <Link href="/destinations" className="btn-primary">
          {lang === "fr"
            ? "Voir toutes les destinations"
            : "View all destinations"}
          <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </div>
  );
}
