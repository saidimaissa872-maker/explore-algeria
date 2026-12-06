"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import { useLanguage } from "@/components/providers/AppProviders";
import { homePhoto, photoEntries, photoLabels } from "@/data/photos";

export default function AboutContent() {
  const { t, lang } = useLanguage();

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card p-7 sm:p-9">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest/5 text-forest">
            <Icon name="compass" size={24} />
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-forest">
            {t.about.visionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t.about.visionText}
          </p>
        </div>
        <div className="card p-7 sm:p-9">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold-700">
            <Icon name="route" size={24} />
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-forest">
            {t.about.missionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t.about.missionText}
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="card p-7 sm:p-9">
          <h2 className="text-2xl font-semibold text-forest">
            {t.about.objectivesTitle}
          </h2>
          <ul className="mt-5 space-y-3">
            {t.about.objectives.map((objective) => (
              <li key={objective} className="flex items-start gap-3 text-sm text-forest/85">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Icon name="check" size={12} />
                </span>
                {objective}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-4xl">
          <Photo
            photoKey={homePhoto.about}
            variant="heritage"
            seed="about-algeria"
            instance="about"
            alt={t.about.title}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full min-h-[260px] w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/55 to-transparent" />
          <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-beige-light">
            Discover Algeria. Experience its beauty.
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-forest">{t.about.valuesTitle}</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {t.about.values.map((value, index) => (
            <div
              key={value.title}
              className="rounded-3xl border border-forest/10 bg-white p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold/15 text-gold-700">
                <Icon
                  name={(["shield", "users", "route"] as const)[index] ?? "shield"}
                  size={20}
                />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-forest">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {value.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <section id="sources" className="scroll-mt-32 card p-7 sm:p-9">
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-forest">
          <Icon name="shield" size={22} className="text-gold-600" />
          {t.footer.sources}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {t.common.sourceNote}
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-beige-light p-4">
            <h3 className="text-sm font-semibold text-forest">
              {lang === "fr" ? "Notre méthode" : "Our method"}
            </h3>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              <li className="flex gap-2">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {lang === "fr"
                  ? "Privilégier les sources officielles et institutionnelles."
                  : "Prioritise official and institutional sources."}
              </li>
              <li className="flex gap-2">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {lang === "fr"
                  ? "Enregistrer l'URL et la date de vérification de chaque information."
                  : "Record the URL and verification date of each piece of information."}
              </li>
              <li className="flex gap-2">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {lang === "fr"
                  ? "Identifier clairement les contenus non vérifiés."
                  : "Clearly label unverified content."}
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-beige-light p-4">
            <h3 className="text-sm font-semibold text-forest">
              {lang === "fr" ? "Ce que nous n'affichons pas" : "What we don't show"}
            </h3>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              <li className="flex gap-2">
                <Icon name="close" size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {lang === "fr"
                  ? "Aucun tarif, horaire ou disponibilité inventé."
                  : "No invented prices, opening hours or availability."}
              </li>
              <li className="flex gap-2">
                <Icon name="close" size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {lang === "fr"
                  ? "Aucune coordonnée GPS non vérifiée."
                  : "No unverified GPS coordinates."}
              </li>
              <li className="flex gap-2">
                <Icon name="close" size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {lang === "fr"
                  ? "Aucun faux témoignage ou partenariat officiel."
                  : "No fake testimonials or official partnerships."}
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-5 text-xs text-muted">
          {lang === "fr"
            ? "Les fiches destinations de ce projet portent la mention « Contenu de démonstration » et leurs sources affichent la date de vérification (ou « Non vérifiée »)."
            : "Destination pages in this project are labelled “Demo content” and their sources show the verification date (or “Not verified”)."}
        </p>
      </section>

      <section id="credits" className="scroll-mt-32 card p-7 sm:p-9">
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-forest">
          <Icon name="sparkles" size={22} className="text-gold-600" />
          {lang === "fr" ? "Crédits photographiques" : "Photo credits"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {lang === "fr"
            ? "Les photographies du site sont des images réelles sous licence Creative Commons, hébergées localement et utilisées sans modification (recadrage d'affichage uniquement). Crédits et liens de provenance ci-dessous."
            : "The site's photographs are real images under Creative Commons licences, hosted locally and used unmodified (display cropping only). Credits and source links are listed below."}
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {photoEntries.map(([key, meta]) => {
            const label = photoLabels[key];
            return (
              <li key={key} className="rounded-2xl bg-beige-light p-4">
                <p className="text-sm font-semibold text-forest">
                  {label ? label[lang] : key}
                </p>
                <p className="mt-1 text-xs text-muted">
                  © {meta.author} ·{" "}
                  <a
                    href={meta.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-forest"
                  >
                    {meta.license}
                  </a>
                </p>
                <a
                  href={meta.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gold-700 underline-offset-4 hover:underline"
                >
                  Wikimedia Commons
                  <Icon name="external" size={12} />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="legal" className="scroll-mt-32 card p-7 sm:p-9">
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-forest">
          <Icon name="info" size={22} className="text-gold-600" />
          {t.footer.legalNotice} · {t.footer.privacy}
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
          <p>{t.about.notice}</p>
          <p>
            {lang === "fr"
              ? "Ce site ne collecte pas de données personnelles à des fins commerciales. Les favoris et voyages sont stockés localement dans votre navigateur. Le formulaire de contact valide vos champs mais n'envoie pas d'e-mail tant qu'un service n'est pas configuré."
              : "This site does not collect personal data for commercial purposes. Favourites and trips are stored locally in your browser. The contact form validates your fields but does not send email until a service is configured."}
          </p>
          <p>
            {lang === "fr"
              ? "Les photographies sont des images réelles sous licence Creative Commons, créditées dans la section « Crédits photographiques ». Des illustrations SVG locales servent de secours si une image ne se charge pas."
              : "Photographs are real images under Creative Commons licences, credited in the “Photo credits” section. Local SVG illustrations are used as a fallback if an image fails to load."}
          </p>
          <p>
            <a
              href="#credits"
              className="font-medium text-forest underline underline-offset-4 hover:text-gold-700"
            >
              {lang === "fr" ? "Voir les crédits photographiques" : "View photo credits"}
            </a>
          </p>
        </div>
      </section>

      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/destinations" className="btn-primary">
          {t.nav.destinations}
          <Icon name="arrow-right" size={16} />
        </Link>
        <Link href="/contact" className="btn-outline">
          {t.nav.contact}
        </Link>
      </div>
    </div>
  );
}
