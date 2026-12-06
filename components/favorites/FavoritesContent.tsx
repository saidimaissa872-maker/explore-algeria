"use client";

import Link from "next/link";
import DestinationCard from "@/components/ui/DestinationCard";
import Icon from "@/components/ui/Icon";
import { useFavorites, useLanguage } from "@/components/providers/AppProviders";
import { destinationBySlug } from "@/data/destinations";

export default function FavoritesContent() {
  const { favorites, clearFavorites, ready } = useFavorites();
  const { t, lang } = useLanguage();

  const items = favorites
    .map((slug) => destinationBySlug[slug])
    .filter((destination): destination is NonNullable<typeof destination> =>
      Boolean(destination)
    );

  if (!ready) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-80 animate-pulse rounded-3xl bg-white/70" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-forest/20 bg-white/60 p-12 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest/5 text-forest">
          <Icon name="heart" size={28} />
        </span>
        <h2 className="mt-4 text-xl font-semibold text-forest">
          {t.favorites.empty}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {t.favorites.subtitle}
        </p>
        <Link href="/destinations" className="btn-primary mt-6">
          {t.favorites.browse}
          <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted">
          {items.length} {t.favorites.count}
        </p>
        <button
          type="button"
          onClick={clearFavorites}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
        >
          <Icon name="trash" size={15} />
          {lang === "fr" ? "Tout retirer" : "Remove all"}
        </button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((destination, index) => (
          <DestinationCard
            key={destination.slug}
            destination={destination}
            instance={`fav-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
