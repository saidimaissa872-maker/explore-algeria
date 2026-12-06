"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import DestinationCard from "@/components/ui/DestinationCard";
import Icon, { type IconName } from "@/components/ui/Icon";
import DemoBadge from "@/components/ui/DemoBadge";
import { useLanguage } from "@/components/providers/AppProviders";
import { destinations } from "@/data/destinations";
import { regions } from "@/data/regions";
import { experiences } from "@/data/experiences";
import { culture } from "@/data/culture";
import { testimonials } from "@/data/testimonials";
import {
  culturePhoto,
  experiencePhoto,
  homePhoto,
  regionPhoto
} from "@/data/photos";

const experienceIcons: Record<string, IconName> = {
  balneaire: "waves",
  randonnees: "mountain",
  saharien: "sun",
  camping: "tree",
  "culture-decouverte": "landmark",
  gastronomie: "sparkles",
  historique: "landmark",
  aventure: "compass"
};

const whyIcons: IconName[] = ["sparkles", "landmark", "users", "route"];

export default function HomeContent() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");

  const popular = useMemo(
    () => destinations.filter((d) => d.popular).slice(0, 6),
    []
  );
  const featuredExperiences = experiences;
  const cultureHighlights = useMemo(
    () => culture.filter((c) => ["gastronomie", "artisanat", "architecture", "musique"].includes(c.id)),
    []
  );
  const gastronomy = culture.find((c) => c.id === "gastronomie");

  const onSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (region) params.set("region", region);
    router.push(`/destinations${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest-900">
        <Photo
          photoKey={homePhoto.hero}
          variant="coast"
          seed="explore-algeria-hero"
          instance="hero"
          alt={t.home.heroTitle}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/85 via-forest-900/55 to-forest-900/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(197,160,74,0.28),transparent_45%)]" />

        <div className="container-px relative flex min-h-[86vh] flex-col justify-center pb-16 pt-24 text-beige-light sm:min-h-[90vh]">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow text-gold-200">
              <span className="h-px w-8 bg-gold-300" aria-hidden />
              {t.home.heroKicker}
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              {t.home.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-beige/85 sm:text-lg">
              {t.home.heroSubtitle}
            </p>
          </div>

          <form
            onSubmit={onSearch}
            className="mt-9 max-w-3xl animate-fade-up"
            role="search"
            style={{ animationDelay: "120ms" }}
          >
            <label htmlFor="hero-search" className="sr-only">
              {t.home.heroSearchLabel}
            </label>
            <div className="flex flex-col gap-2 rounded-3xl bg-white/95 p-2 shadow-card ring-1 ring-white/40 backdrop-blur md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 px-3">
                <Icon name="search" size={20} className="shrink-0 text-forest/60" />
                <input
                  id="hero-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.home.heroSearchLabel}
                  className="w-full bg-transparent py-3 text-sm text-ink outline-none placeholder:text-muted/80"
                />
              </div>
              <div className="hidden h-8 w-px bg-forest/10 md:block" aria-hidden />
              <div className="flex items-center gap-2 px-3 md:w-56">
                <Icon name="map-pin" size={18} className="shrink-0 text-forest/60" />
                <label htmlFor="hero-region" className="sr-only">
                  {t.common.region}
                </label>
                <select
                  id="hero-region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  className="w-full appearance-none bg-transparent py-3 text-sm text-ink outline-none"
                >
                  <option value="">{t.common.allRegions}</option>
                  {regions.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name[lang]}
                    </option>
                  ))}
                </select>
                <Icon name="chevron-down" size={16} className="shrink-0 text-forest/50" />
              </div>
              <button type="submit" className="btn-primary md:!px-7">
                <Icon name="search" size={17} />
                {t.home.heroSearchCta}
              </button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-beige/75">
            <span className="mr-1">{lang === "fr" ? "Idées :" : "Ideas:"}</span>
            {destinations
              .filter((d) => ["alger", "ghardaia", "djanet", "tipaza"].includes(d.slug))
              .map((destination) => (
                <Link
                  key={destination.slug}
                  href={`/destinations/${destination.slug}`}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 backdrop-blur transition-colors hover:border-gold/60 hover:text-gold-200"
                >
                  {destination.name[lang]}
                </Link>
              ))}
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[
              { value: destinations.length, label: t.nav.destinations },
              { value: regions.length, label: t.nav.regions },
              { value: experiences.length, label: t.nav.experiences },
              { value: 2, label: lang === "fr" ? "Langues" : "Languages" }
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-semibold text-gold-200">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-beige/70">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-beige">
        <div className="container-px">
          <SectionHeading
            eyebrow={t.home.popularKicker}
            title={t.home.popularTitle}
            subtitle={t.home.popularSubtitle}
            action={
              <Link href="/destinations" className="btn-outline">
                {t.common.viewAll}
                <Icon name="arrow-right" size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                instance={`home-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white">
        <div className="container-px section">
          <SectionHeading
            eyebrow={t.home.regionsKicker}
            title={t.home.regionsTitle}
            subtitle={t.home.regionsSubtitle}
            action={
              <Link href="/regions" className="btn-outline">
                {t.common.viewAll}
                <Icon name="arrow-right" size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((item) => {
              const count = destinations.filter(
                (destination) => destination.regionId === item.id
              ).length;
              return (
                <Link
                  key={item.id}
                  href={`/regions#${item.id}`}
                  className="group relative h-60 overflow-hidden rounded-3xl shadow-card ring-1 ring-forest/10"
                >
                  <Photo
                    photoKey={regionPhoto[item.id]}
                    variant={item.visual}
                    seed={item.id}
                    instance="region-home"
                    alt={item.name[lang]}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 text-beige-light">
                    <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-200">
                      {count} {t.common.destinationsCount}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">{item.name[lang]}</h3>
                    <p className="mt-1 text-sm text-beige/80">{item.short[lang]}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-200">
                      {t.common.readMore}
                      <Icon
                        name="arrow-right"
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-beige-light grain">
        <div className="container-px">
          <SectionHeading
            eyebrow={t.home.experiencesKicker}
            title={t.home.experiencesTitle}
            subtitle={t.home.experiencesSubtitle}
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredExperiences.map((experience) => (
              <Link
                key={experience.id}
                href={`/experiences#${experience.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative h-36 overflow-hidden">
                  <Photo
                    photoKey={experiencePhoto[experience.id] ?? homePhoto.nature}
                    variant={experience.visual}
                    seed={experience.id}
                    instance={`experience-home-${experience.id}`}
                    alt={experience.title[lang]}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/55 to-transparent" />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-forest shadow-soft">
                    <Icon name={experienceIcons[experience.id] ?? "compass"} size={19} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-forest">
                    {experience.title[lang]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {experience.description[lang]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold-600">
                    {t.common.readMore}
                    <Icon name="arrow-right" size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-4xl shadow-card">
              <Photo
                photoKey={homePhoto.nature}
                variant="mountain"
                seed="nature-adventure"
                instance="home-nature"
                alt={t.home.natureTitle}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-[340px] w-full sm:h-[420px]"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden w-56 overflow-hidden rounded-3xl shadow-card ring-4 ring-white sm:block">
              <Photo
                photoKey={homePhoto.natureSecondary}
                variant="desert"
                seed="nature-desert"
                instance="home-nature-2"
                alt={`${t.home.natureTitle} — Djanet`}
                sizes="(min-width: 640px) 224px, 100vw"
                className="h-36 w-full"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow={t.home.natureKicker}
              title={t.home.natureTitle}
              subtitle={t.home.natureSubtitle}
              align="left"
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Béjaïa", "Tamanrasset", "Jijel", "Djanet"].map((name) => (
                <li key={name}>
                  <Link
                    href={`/destinations/${name
                      .toLowerCase()
                      .normalize("NFD")
                      .replace(/[\u0300-\u036f]/g, "")}`}
                    className="flex items-center justify-between rounded-2xl border border-forest/10 bg-beige-light px-4 py-3 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-white"
                  >
                    {name}
                    <Icon name="arrow-right" size={15} className="text-gold-600" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/experiences#aventure" className="btn-primary mt-8">
              {t.nav.experiences}
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-beige">
        <div className="container-px">
          <SectionHeading
            eyebrow={t.home.cultureKicker}
            title={t.home.cultureTitle}
            subtitle={t.home.cultureSubtitle}
            action={
              <Link href="/culture" className="btn-outline">
                {t.common.viewAll}
                <Icon name="arrow-right" size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cultureHighlights.map((entry) => (
              <Link
                key={entry.id}
                href={`/culture#${entry.id}`}
                className="group overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="h-36 overflow-hidden">
                  <Photo
                    photoKey={culturePhoto[entry.id] ?? homePhoto.hero}
                    variant={entry.visual}
                    seed={entry.id}
                    instance="culture-home"
                    alt={entry.title[lang]}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-forest">
                    {entry.title[lang]}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                    {entry.description[lang]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {gastronomy ? (
        <section className="relative overflow-hidden bg-forest text-beige-light">
          <div className="container-px section grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-gold-200">{t.home.gastronomyKicker}</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                {t.home.gastronomyTitle}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-beige/80">
                {t.home.gastronomySubtitle}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-beige/70">
                {gastronomy.description[lang]}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {gastronomy.highlights[lang].map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-beige/85"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
              <Link href="/culture#gastronomie" className="btn-gold mt-8">
                {t.common.readMore}
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-4xl ring-1 ring-white/15">
                <Photo
                  photoKey={homePhoto.gastronomy}
                  variant="heritage"
                  seed="gastronomy"
                  instance="home-food"
                  alt={t.home.gastronomyTitle}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-[320px] w-full sm:h-[400px]"
                />
              </div>
              <div className="absolute -left-4 top-6 hidden rounded-2xl bg-beige-light px-4 py-3 text-forest shadow-card sm:block">
                <p className="text-[0.65rem] uppercase tracking-widest text-gold-600">
                  {lang === "fr" ? "Saveurs" : "Flavours"}
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {lang === "fr"
                    ? "Méditerranée & Sahara"
                    : "Mediterranean & Sahara"}
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section bg-white">
        <div className="container-px">
          <SectionHeading
            eyebrow={t.home.whyKicker}
            title={t.home.whyTitle}
            subtitle={t.home.whySubtitle}
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.why.map((item, index) => (
              <div
                key={item.title}
                className="rounded-3xl border border-forest/10 bg-beige-light p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold/15 text-gold-700">
                  <Icon name={whyIcons[index] ?? "sparkles"} size={21} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-beige">
        <div className="container-px">
          <SectionHeading
            eyebrow={t.home.testimonialsKicker}
            title={t.home.testimonialsTitle}
            align="center"
          />
          <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted">
            {t.home.testimonialsNote}
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.id}
                className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest/5"
              >
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Icon key={index} name="sparkles" size={14} />
                  ))}
                  <DemoBadge
                    label={lang === "fr" ? "Fictif" : "Fictional"}
                    className="ml-auto"
                  />
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-forest/90">
                  “{testimonial.quote[lang]}”
                </blockquote>
                <figcaption className="mt-5 border-t border-forest/10 pt-4">
                  <p className="text-sm font-semibold text-forest">
                    {testimonial.author[lang]}
                  </p>
                  <p className="text-xs text-muted">{testimonial.origin[lang]}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige pb-20">
        <div className="container-px">
          <div className="relative overflow-hidden rounded-4xl bg-forest px-6 py-14 text-center text-beige-light shadow-card sm:px-12">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <div className="absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            <div className="relative mx-auto max-w-2xl">
              <Icon name="route" size={34} className="mx-auto text-gold-200" />
              <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
                {t.home.ctaTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-beige/80">
                {t.home.ctaSubtitle}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/planner" className="btn-gold">
                  <Icon name="route" size={18} />
                  {t.home.ctaButton}
                </Link>
                <Link href="/destinations" className="btn-ghost border border-white/25">
                  {t.home.ctaSecondary}
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
