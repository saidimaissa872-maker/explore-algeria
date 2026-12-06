"use client";

import Link from "next/link";
import Photo from "@/components/ui/Photo";
import FavoriteButton from "@/components/ui/FavoriteButton";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";
import { regionById } from "@/data/regions";
import { categoryById } from "@/data/categories";
import type { Destination } from "@/types";

export default function DestinationCard({
  destination,
  instance = "0"
}: {
  destination: Destination;
  instance?: string;
}) {
  const { lang, t } = useLanguage();
  const region = regionById[destination.regionId];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-forest/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative h-56 overflow-hidden">
        <Photo
          photoKey={destination.slug}
          variant={destination.visual}
          seed={destination.slug}
          instance={instance}
          alt={`${destination.name[lang]} — ${region.name[lang]}`}
          className="h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/45 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="badge bg-beige-light/90 text-forest backdrop-blur">
            <Icon name="map-pin" size={13} />
            {region.name[lang]}
          </span>
        </div>
        <div className="absolute right-4 top-4 z-10">
          <FavoriteButton slug={destination.slug} />
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {destination.categories.slice(0, 3).map((category) => (
            <span
              key={category}
              className="badge bg-forest/70 text-beige-light backdrop-blur"
            >
              {categoryById[category].name[lang]}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-forest">
            <Link href={`/destinations/${destination.slug}`}>
              <span className="absolute inset-0 z-[1]" aria-hidden="true" />
              {destination.name[lang]}
            </Link>
          </h3>
          <span className="mt-1 shrink-0 text-[0.6rem] font-semibold uppercase tracking-widest text-gold-600">
            {t.common.demoBadge}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          {destination.short[lang]}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-forest">
          <Icon name="arrow-right" size={16} className="text-gold-600" />
          {t.common.viewDestination}
        </div>
      </div>
    </article>
  );
}
