"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-forest text-beige-light">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(197,160,74,0.25),transparent_55%)]" />
      <div className="container-px relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-serif text-7xl font-semibold text-gold-200 sm:text-8xl">
          {t.notFound.code}
        </p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 max-w-md text-base text-beige/80">{t.notFound.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-gold">
            <Icon name="arrow-left" size={16} />
            {t.notFound.home}
          </Link>
          <Link href="/destinations" className="btn-ghost border border-white/25">
            {t.notFound.destinations}
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
