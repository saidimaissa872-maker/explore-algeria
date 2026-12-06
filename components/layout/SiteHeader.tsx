"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { useFavorites, useLanguage, usePlanner } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";
import type { Lang } from "@/types";

export default function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const { favorites } = useFavorites();
  const { activeTrip } = usePlanner();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const nav = [
    { href: "/", label: t.nav.home },
    { href: "/destinations", label: t.nav.destinations },
    { href: "/regions", label: t.nav.regions },
    { href: "/experiences", label: t.nav.experiences },
    { href: "/culture", label: t.nav.culture },
    { href: "/about", label: t.nav.about }
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const langCodes: Lang[] = ["fr", "en"];

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-forest text-beige-light">
        <div className="container-px flex h-9 items-center justify-between gap-4 text-[0.68rem]">
          <p className="hidden tracking-[0.14em] sm:block">
            Discover Algeria. Experience its beauty.
          </p>
          <p className="flex items-center gap-2 tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
            {lang === "fr" ? "Projet de démonstration" : "Demo project"}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-forest/10 bg-beige-light/95 shadow-soft backdrop-blur"
            : "border-transparent bg-beige-light/80 backdrop-blur"
        )}
      >
        <div className="container-px flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo />

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label={lang === "fr" ? "Navigation principale" : "Main navigation"}
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "text-forest"
                    : "text-muted hover:text-forest"
                )}
              >
                {item.label}
                {isActive(item.href) ? (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold" />
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="hidden items-center rounded-full border border-forest/15 bg-white/70 p-0.5 sm:flex"
              role="group"
              aria-label={lang === "fr" ? "Choix de la langue" : "Language choice"}
            >
              {langCodes.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                    lang === code
                      ? "bg-forest text-beige-light"
                      : "text-muted hover:text-forest"
                  )}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <Link
              href="/favorites"
              className="relative grid h-10 w-10 place-items-center rounded-full border border-forest/15 bg-white/70 text-forest transition-colors hover:border-forest hover:bg-white"
              aria-label={t.nav.favorites}
              title={t.nav.favorites}
            >
              <Icon name="heart" size={18} />
              {favorites.length > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-bold text-forest-800">
                  {favorites.length}
                </span>
              ) : null}
            </Link>

            <Link
              href="/planner"
              className="relative hidden h-10 w-10 place-items-center rounded-full border border-forest/15 bg-white/70 text-forest transition-colors hover:border-forest hover:bg-white sm:grid"
              aria-label={t.nav.planner}
              title={t.nav.planner}
            >
              <Icon name="route" size={18} />
              {activeTrip && activeTrip.steps.length > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-forest px-1 text-[0.6rem] font-bold text-beige-light">
                  {activeTrip.steps.length}
                </span>
              ) : null}
            </Link>

            <Link href="/destinations" className="btn-primary hidden !px-5 !py-2.5 lg:inline-flex">
              <Icon name="compass" size={17} />
              {t.nav.explore}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 bg-white/70 text-forest lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100vh-6.25rem)] overflow-y-auto border-b border-forest/10 bg-beige-light shadow-soft lg:hidden"
        >
          <div className="container-px space-y-6 py-6">
            <nav className="grid gap-1" aria-label="Navigation mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-forest text-beige-light"
                      : "text-forest hover:bg-forest/5"
                  )}
                >
                  {item.label}
                  <Icon name="arrow-right" size={16} />
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-2">
              <Link href="/planner" className="btn-outline !px-4 !py-2.5">
                <Icon name="route" size={16} />
                {t.nav.planner}
              </Link>
              <Link href="/favorites" className="btn-outline !px-4 !py-2.5">
                <Icon name="heart" size={16} />
                {t.nav.favorites}
              </Link>
              <Link href="/contact" className="btn-outline col-span-2 !px-4 !py-2.5">
                <Icon name="mail" size={16} />
                {t.nav.contact}
              </Link>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 ring-1 ring-forest/10">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                {lang === "fr" ? "Langue" : "Language"}
              </span>
              <div className="flex gap-1">
                {langCodes.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                      lang === code
                        ? "bg-forest text-beige-light"
                        : "bg-beige text-forest"
                    )}
                  >
                    {code === "fr" ? "Français" : "English"}
                  </button>
                ))}
              </div>
            </div>

            <Link href="/destinations" className="btn-primary w-full">
              <Icon name="compass" size={18} />
              {t.nav.explore}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
