"use client";

import Link from "next/link";
import Photo from "@/components/ui/Photo";
import DemoBadge from "@/components/ui/DemoBadge";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";
import { culture } from "@/data/culture";
import { culturePhoto } from "@/data/photos";

export default function CultureContent() {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-8">
      {culture.map((entry, index) => {
        const reversed = index % 2 === 1;
        return (
          <article
            key={entry.id}
            id={entry.id}
            className="scroll-mt-32 overflow-hidden rounded-4xl bg-white shadow-card ring-1 ring-forest/5"
          >
            <div className={`grid lg:grid-cols-[1.1fr_1fr] ${reversed ? "lg:[direction:rtl]" : ""}`}>
              <div className="relative min-h-[240px] lg:min-h-full">
                <Photo
                  photoKey={culturePhoto[entry.id] ?? "alger"}
                  variant={entry.visual}
                  seed={entry.id}
                  instance={`culture-${index}`}
                  alt={entry.title[lang]}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/45 to-transparent" />
              </div>
              <div className="p-6 [direction:ltr] sm:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="eyebrow">{t.nav.culture}</span>
                  <DemoBadge label={t.common.demoBadge} />
                </div>
                <h2 className="mt-2 text-2xl font-semibold text-forest sm:text-3xl">
                  {entry.title[lang]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {entry.description[lang]}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {entry.highlights[lang].map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 rounded-2xl bg-beige-light px-3.5 py-2.5 text-sm text-forest/85"
                    >
                      <Icon name="check" size={14} className="shrink-0 text-gold-600" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href="/destinations" className="btn-primary">
          {lang === "fr" ? "Explorer les destinations" : "Explore destinations"}
          <Icon name="arrow-right" size={16} />
        </Link>
        <Link href="/experiences" className="btn-outline">
          {lang === "fr" ? "Voir les expériences" : "View experiences"}
        </Link>
      </div>
    </div>
  );
}
