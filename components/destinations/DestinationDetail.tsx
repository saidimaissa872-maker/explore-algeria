"use client";

import Link from "next/link";
import Photo from "@/components/ui/Photo";
import FavoriteButton from "@/components/ui/FavoriteButton";
import AddToTripButton from "@/components/ui/AddToTripButton";
import DemoBadge from "@/components/ui/DemoBadge";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";
import { regionById } from "@/data/regions";
import { categoryById } from "@/data/categories";
import { formatVerifiedAt } from "@/lib/utils";
import type { Destination } from "@/types";

export default function DestinationDetail({
  destination,
  similar
}: {
  destination: Destination;
  similar: Destination[];
}) {
  const { lang, t } = useLanguage();
  const region = regionById[destination.regionId];
  const gallery = [destination, ...similar.slice(0, 3)];

  return (
    <article>
      <section className="relative isolate overflow-hidden bg-forest-900">
        <Photo
          photoKey={destination.slug}
          variant={destination.visual}
          seed={destination.slug}
          instance="detail-hero"
          alt={`${destination.name[lang]} — ${region.name[lang]}`}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/70 via-forest-900/55 to-forest-900/95" />
        <div className="container-px relative pb-14 pt-10 text-beige-light">
          <nav aria-label="Fil d'Ariane" className="text-xs text-beige/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-gold-200">
                  {t.common.home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/destinations" className="hover:text-gold-200">
                  {t.nav.destinations}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-gold-200">{destination.name[lang]}</li>
            </ol>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="badge bg-white/15 text-beige-light ring-1 ring-white/20 backdrop-blur">
              <Icon name="map-pin" size={13} />
              {region.name[lang]}
            </span>
            <DemoBadge label={t.common.demoBadge} tone="light" />
          </div>

          <h1 className="mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl lg:text-6xl">
            {destination.name[lang]}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-beige/85">
            {destination.short[lang]}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-beige/70">
            <Icon name="map-pin" size={16} className="text-gold-200" />
            {destination.location[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AddToTripButton slug={destination.slug} />
            <div className="flex items-center gap-2">
              <FavoriteButton slug={destination.slug} />
              <span className="text-sm text-beige/75">
                {t.common.addFavorite}
              </span>
            </div>
            <Link
              href="/planner"
              className="btn-ghost border border-white/25"
            >
              <Icon name="route" size={17} />
              {t.nav.planner}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-beige">
        <div className="container-px py-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">{lang === "fr" ? "Galerie" : "Gallery"}</p>
              <h2 className="mt-1 text-2xl font-semibold text-forest">
                {lang === "fr"
                  ? "La destination et ses environs"
                  : "The destination and its surroundings"}
              </h2>
            </div>
            <Link
              href="/about#credits"
              className="text-xs font-medium text-muted underline-offset-4 hover:text-forest hover:underline"
            >
              {lang === "fr" ? "Crédits photographiques" : "Photo credits"}
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <Link
                key={`${item.slug}-${index}`}
                href={`/destinations/${item.slug}`}
                className={`group relative overflow-hidden rounded-2xl ring-1 ring-forest/10 ${
                  index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
              >
                <Photo
                  photoKey={item.slug}
                  variant={item.visual}
                  seed={item.slug}
                  instance={`gallery-${index}`}
                  alt={`${item.name[lang]} — ${regionById[item.regionId].name[lang]}`}
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 50vw, 100vw"
                      : "(min-width: 1024px) 25vw, 50vw"
                  }
                  className={
                    index === 0
                      ? "h-64 w-full transition-transform duration-700 group-hover:scale-105 sm:h-full"
                      : "h-40 w-full transition-transform duration-700 group-hover:scale-105"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/75 via-forest-900/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-3">
                  <p className="text-sm font-semibold text-beige-light">
                    {item.name[lang]}
                  </p>
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-gold-200">
                    {regionById[item.regionId].name[lang]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige pb-16">
        <div className="container-px grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <div className="card p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-forest">
                {lang === "fr" ? "Présentation" : "Overview"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {destination.description[lang]}
              </p>
              <div className="mt-6 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-sm text-forest/85">
                <p className="flex items-start gap-2">
                  <Icon name="info" size={17} className="mt-0.5 shrink-0 text-gold-700" />
                  {t.destination.demoNotice}
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="card p-6">
                <h2 className="flex items-center gap-2 text-xl font-semibold text-forest">
                  <Icon name="landmark" size={20} className="text-gold-600" />
                  {t.common.attractions}
                </h2>
                <ul className="mt-4 space-y-3">
                  {destination.attractions[lang].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-forest/85">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                        <Icon name="check" size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-6">
                <h2 className="flex items-center gap-2 text-xl font-semibold text-forest">
                  <Icon name="compass" size={20} className="text-gold-600" />
                  {t.common.activities}
                </h2>
                <ul className="mt-4 space-y-3">
                  {destination.activities[lang].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-forest/85">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                        <Icon name="check" size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-semibold text-forest">
                <Icon name="info" size={20} className="text-gold-600" />
                {t.common.tips}
              </h2>
              <ul className="mt-4 space-y-3">
                {destination.tips[lang].map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 rounded-2xl bg-beige px-4 py-3 text-sm text-forest/85"
                  >
                    <span className="mt-0.5 text-gold-600">
                      <Icon name="sparkles" size={16} />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-forest">
                {t.common.usefulInfo}
              </h2>
              <dl className="mt-4 divide-y divide-forest/10">
                {destination.usefulInfo.map((item) => (
                  <div
                    key={item.label[lang]}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="text-sm font-medium text-forest">
                      {item.label[lang]}
                    </dt>
                    <dd className="text-sm text-muted">{item.value[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="card p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-semibold text-forest">
                <Icon name="shield" size={20} className="text-gold-600" />
                {t.common.sourceTitle}
              </h2>
              <p className="mt-2 text-sm text-muted">{t.common.sourceNote}</p>
              <ul className="mt-5 space-y-3">
                {destination.sources.map((source) => (
                  <li
                    key={source.url + source.label}
                    className="rounded-2xl border border-forest/10 p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
                      >
                        {source.label}
                        <Icon name="external" size={13} />
                      </a>
                      {source.isOfficial ? (
                        <span className="badge bg-forest/10 text-forest">
                          {t.common.official}
                        </span>
                      ) : null}
                      <span
                        className={
                          source.verifiedAt
                            ? "badge bg-forest/10 text-forest"
                            : "badge bg-gold/15 text-gold-700"
                        }
                      >
                        {formatVerifiedAt(source.verifiedAt, lang)}
                      </span>
                    </div>
                    <p className="mt-2 break-all text-xs text-muted">{source.url}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-forest">
                {lang === "fr" ? "En un coup d'œil" : "At a glance"}
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">
                    {t.common.region}
                  </dt>
                  <dd className="mt-1 font-medium text-forest">
                    {region.name[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">
                    {t.common.location}
                  </dt>
                  <dd className="mt-1 text-forest/85">{destination.location[lang]}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">
                    {t.common.category}
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {destination.categories.map((category) => (
                      <span
                        key={category}
                        className="badge bg-beige text-forest ring-1 ring-forest/10"
                      >
                        {categoryById[category].name[lang]}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-6 space-y-3">
                <AddToTripButton slug={destination.slug} className="w-full" />
                <FavoriteButton slug={destination.slug} variant="full" />
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="relative h-40 bg-forest-50">
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(18,61,50,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(18,61,50,0.12) 1px, transparent 1px)",
                    backgroundSize: "26px 26px"
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-forest shadow-soft">
                    <Icon name="map-pin" size={22} />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-forest">
                  {lang === "fr" ? "Carte" : "Map"}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {t.common.mapUnavailable}
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-forest p-6 text-beige-light">
              <p className="text-xs uppercase tracking-widest text-gold-200">
                {t.common.demoBadge}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-beige/80">
                {t.common.sourceNote}
              </p>
              <Link
                href="/about#sources"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-200 hover:underline"
              >
                {t.footer.sources}
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-px section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t.common.similar}</p>
              <h2 className="mt-2 text-3xl font-semibold text-forest">
                {t.common.similar}
              </h2>
            </div>
            <Link href="/destinations" className="btn-outline">
              {t.common.backToDestinations}
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item, index) => (
              <article
                key={item.slug}
                className="group overflow-hidden rounded-3xl bg-beige-light shadow-soft ring-1 ring-forest/5 transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative h-40 overflow-hidden">
                  <Photo
                    photoKey={item.slug}
                    variant={item.visual}
                    seed={item.slug}
                    instance={`similar-${index}`}
                    alt={`${item.name[lang]} — ${regionById[item.regionId].name[lang]}`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent" />
                </div>
                <div className="p-5">
                  <p className="text-[0.65rem] uppercase tracking-widest text-gold-600">
                    {regionById[item.regionId].name[lang]}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-forest">
                    {item.name[lang]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">
                    {item.short[lang]}
                  </p>
                  <Link
                    href={`/destinations/${item.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold-700"
                  >
                    {t.common.viewDestination}
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
