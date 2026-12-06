"use client";

import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";

export default function SiteFooter() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  const exploreLinks = [
    { href: "/destinations", label: t.nav.destinations },
    { href: "/regions", label: t.nav.regions },
    { href: "/experiences", label: t.nav.experiences },
    { href: "/culture", label: t.nav.culture }
  ];

  const practicalLinks = [
    { href: "/planner", label: t.nav.planner },
    { href: "/favorites", label: t.nav.favorites },
    { href: "/contact", label: t.nav.contact }
  ];

  const infoLinks = [
    { href: "/about", label: t.nav.about },
    { href: "/about#sources", label: t.footer.sources },
    { href: "/about#credits", label: lang === "fr" ? "Crédits photos" : "Photo credits" },
    { href: "/about#legal", label: t.footer.legalNotice },
    { href: "/about#legal", label: t.footer.privacy }
  ];

  return (
    <footer className="mt-8 bg-forest text-beige">
      <div className="container-px grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-beige/75">
            {t.footer.about}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-beige/70 ring-1 ring-white/10">
            <Icon name="shield" size={14} className="text-gold-200" />
            {t.footer.disclaimer}
          </p>
        </div>

        <FooterColumn title={t.footer.explore} links={exploreLinks} />
        <FooterColumn title={t.footer.practical} links={practicalLinks} />
        <FooterColumn title={t.footer.legal} links={infoLinks} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col gap-3 py-6 text-xs text-beige/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Explore Algeria. {t.footer.rights}
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
            {lang === "fr"
              ? "Contenu de démonstration — aucune donnée officielle."
              : "Demo content — no official data."}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-200">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((link, index) => (
          <li key={`${link.href}-${index}`}>
            <Link
              href={link.href}
              className="text-beige/75 transition-colors hover:text-gold-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
