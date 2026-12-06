"use client";

import { useEffect, useMemo, useState } from "react";
import DestinationCard from "@/components/ui/DestinationCard";
import Icon from "@/components/ui/Icon";
import { useLanguage } from "@/components/providers/AppProviders";
import { destinations } from "@/data/destinations";
import { regions } from "@/data/regions";
import { categories } from "@/data/categories";
import type { CategoryId, RegionId } from "@/types";

const PER_PAGE = 6;

export default function DestinationsExplorer() {
  const { t, lang } = useLanguage();

  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<"az" | "za">("az");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setRegion(params.get("region") ?? "");
    setCategory(params.get("category") ?? "");
  }, []);

  useEffect(() => {
    setPage(1);
  }, [query, region, category, sort]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return destinations
      .filter((destination) => {
        if (!normalized) return true;
        const haystack = [
          destination.name.fr,
          destination.name.en,
          destination.short.fr,
          destination.short.en,
          destination.location.fr,
          destination.location.en
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalized);
      })
      .filter((destination) =>
        region ? destination.regionId === (region as RegionId) : true
      )
      .filter((destination) =>
        category ? destination.categories.includes(category as CategoryId) : true
      )
      .sort((a, b) => {
        const left = a.name[lang].localeCompare(b.name[lang], lang);
        return sort === "az" ? left : -left;
      });
  }, [query, region, category, sort, lang]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (safePage - 1) * PER_PAGE,
    safePage * PER_PAGE
  );

  const hasFilters = Boolean(query || region || category || sort !== "az");

  const resetFilters = () => {
    setQuery("");
    setRegion("");
    setCategory("");
    setSort("az");
    setPage(1);
  };

  return (
    <div>
      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              {t.destinations.filterLabel}
            </p>
            <p className="mt-1 text-sm text-muted">
              {filtered.length} {t.common.results}
            </p>
          </div>
          {hasFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              <Icon name="close" size={14} />
              {t.common.resetFilters}
            </button>
          ) : null}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <label htmlFor="destination-search" className="label">
              {t.destinations.nameSearch}
            </label>
            <div className="relative">
              <Icon
                name="search"
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest/50"
              />
              <input
                id="destination-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="input pl-11"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-region" className="label">
              {t.common.region}
            </label>
            <div className="relative">
              <select
                id="filter-region"
                value={region}
                onChange={(event) => setRegion(event.target.value)}
                className="select"
              >
                <option value="">{t.common.allRegions}</option>
                {regions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name[lang]}
                  </option>
                ))}
              </select>
              <Icon
                name="chevron-down"
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest/50"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-category" className="label">
              {t.common.category}
            </label>
            <div className="relative">
              <select
                id="filter-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="select"
              >
                <option value="">{t.common.allCategories}</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name[lang]}
                  </option>
                ))}
              </select>
              <Icon
                name="chevron-down"
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest/50"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-sort" className="label">
              {t.common.sort}
            </label>
            <div className="relative">
              <select
                id="filter-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as "az" | "za")}
                className="select"
              >
                <option value="az">{t.common.sortAz}</option>
                <option value="za">{t.common.sortZa}</option>
              </select>
              <Icon
                name="chevron-down"
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest/50"
              />
            </div>
          </div>
        </div>
      </div>

      {visible.length > 0 ? (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                instance={`catalogue-${safePage}-${index}`}
              />
            ))}
          </div>

          {totalPages > 1 ? (
            <nav
              className="mt-10 flex items-center justify-center gap-2"
              aria-label={lang === "fr" ? "Pagination" : "Pagination"}
            >
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-2 text-sm font-semibold text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="arrow-left" size={15} />
                {t.common.previous}
              </button>

              {Array.from({ length: totalPages }).map((_, index) => {
                const pageNumber = index + 1;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    aria-current={safePage === pageNumber ? "page" : undefined}
                    className={
                      safePage === pageNumber
                        ? "grid h-10 w-10 place-items-center rounded-full bg-forest text-sm font-semibold text-beige-light"
                        : "grid h-10 w-10 place-items-center rounded-full border border-forest/15 bg-white text-sm font-semibold text-forest transition-colors hover:border-forest"
                    }
                  >
                    {pageNumber}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-2 text-sm font-semibold text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t.common.next}
                <Icon name="arrow-right" size={15} />
              </button>
            </nav>
          ) : null}
        </>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-forest/20 bg-white/60 p-12 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest/5 text-forest">
            <Icon name="search" size={24} />
          </span>
          <p className="mt-4 text-lg font-semibold text-forest">
            {t.common.noResults}
          </p>
          <button type="button" onClick={resetFilters} className="btn-primary mt-5">
            {t.common.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
}
