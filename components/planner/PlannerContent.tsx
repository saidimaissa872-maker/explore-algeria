"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import Icon from "@/components/ui/Icon";
import { useLanguage, usePlanner } from "@/components/providers/AppProviders";
import { destinationBySlug, destinations } from "@/data/destinations";
import { regionById } from "@/data/regions";

export default function PlannerContent() {
  const { t, lang } = useLanguage();
  const {
    trips,
    activeTrip,
    activeTripId,
    createTrip,
    deleteTrip,
    selectTrip,
    addStep,
    removeStep,
    moveStep,
    updateNotes,
    ready
  } = usePlanner();

  const [newTripName, setNewTripName] = useState("");
  const [createError, setCreateError] = useState("");
  const [selectedDestination, setSelectedDestination] = useState("");
  const [addError, setAddError] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = activeTrip ?? (trips.length > 0 ? trips[0] : null);

  useEffect(() => {
    if (ready && !activeTripId && trips.length > 0) {
      selectTrip(trips[0].id);
    }
  }, [ready, activeTripId, trips, selectTrip]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const availableDestinations = useMemo(() => {
    const used = new Set(
      active?.steps.map((step) => step.destinationSlug) ?? []
    );
    return destinations.filter((destination) => !used.has(destination.slug));
  }, [active]);

  const handleCreate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newTripName.trim()) {
      setCreateError(t.planner.nameRequired);
      return;
    }
    createTrip(newTripName);
    setNewTripName("");
    setCreateError("");
  };

  const handleAddStep = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!active) return;
    if (!selectedDestination) {
      setAddError(
        lang === "fr"
          ? "Sélectionnez une destination."
          : "Select a destination."
      );
      return;
    }
    if (
      active.steps.some(
        (step) => step.destinationSlug === selectedDestination
      )
    ) {
      setAddError(t.planner.alreadyAdded);
      return;
    }
    addStep(active.id, selectedDestination);
    setSelectedDestination("");
    setAddError("");
  };

  const handleCopy = async () => {
    if (!active) return;
    const lines = [
      active.name,
      ...active.steps.map((step, index) => {
        const destination = destinationBySlug[step.destinationSlug];
        const name = destination ? destination.name[lang] : step.destinationSlug;
        return `${index + 1}. ${name}${step.notes ? ` — ${step.notes}` : ""}`;
      })
    ];
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDeleteTrip = (id: string) => {
    if (typeof window !== "undefined" && window.confirm(t.planner.deleteTripConfirm)) {
      deleteTrip(id);
    }
  };

  if (!ready) {
    return (
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="h-80 animate-pulse rounded-3xl bg-white/70" />
        <div className="h-80 animate-pulse rounded-3xl bg-white/70" />
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-6">
        <div className="card p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
            {t.planner.create}
          </h2>
          <form onSubmit={handleCreate} className="mt-4 space-y-3">
            <label htmlFor="trip-name" className="sr-only">
              {t.planner.tripName}
            </label>
            <input
              id="trip-name"
              value={newTripName}
              onChange={(event) => {
                setNewTripName(event.target.value);
                setCreateError("");
              }}
              placeholder={t.planner.tripNamePlaceholder}
              className="input"
              aria-invalid={Boolean(createError)}
            />
            {createError ? (
              <p className="text-xs font-medium text-red-600">{createError}</p>
            ) : null}
            <button type="submit" className="btn-primary w-full">
              <Icon name="plus" size={17} />
              {t.planner.createButton}
            </button>
          </form>
        </div>

        <div className="card p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
            {t.planner.selectTrip}
          </h2>
          {trips.length === 0 ? (
            <p className="mt-3 text-sm text-muted">{t.planner.noTrips}</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {trips.map((trip) => (
                <li key={trip.id}>
                  <div
                    className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 transition-colors ${
                      active?.id === trip.id
                        ? "border-forest bg-forest text-beige-light"
                        : "border-forest/10 bg-beige-light text-forest"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectTrip(trip.id)}
                      className="flex-1 text-left"
                      aria-current={active?.id === trip.id ? "true" : undefined}
                    >
                      <span className="block text-sm font-semibold">{trip.name}</span>
                      <span
                        className={`text-xs ${
                          active?.id === trip.id ? "text-beige/70" : "text-muted"
                        }`}
                      >
                        {trip.steps.length} {t.planner.totalSteps}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTrip(trip.id)}
                      aria-label={t.planner.deleteTrip}
                      title={t.planner.deleteTrip}
                      className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-red-500/15 hover:text-red-600"
                    >
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl bg-forest p-5 text-beige-light">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-200">
            <Icon name="check" size={14} />
            {t.planner.saved}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-beige/70">
            {lang === "fr"
              ? "Vos voyages sont enregistrés dans le stockage local de votre navigateur."
              : "Your trips are stored in your browser's local storage."}
          </p>
        </div>
      </aside>

      <div>
        {!active ? (
          <div className="rounded-3xl border border-dashed border-forest/20 bg-white/60 p-12 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest/5 text-forest">
              <Icon name="route" size={28} />
            </span>
            <h2 className="mt-4 text-xl font-semibold text-forest">
              {t.planner.noTrips}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              {t.planner.subtitle}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="card overflow-hidden">
              <div className="bg-forest p-6 text-beige-light sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold-200">
                      {t.planner.title}
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold">{active.name}</h2>
                    <p className="mt-1 text-sm text-beige/70">
                      {active.steps.length} {t.planner.totalSteps}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-ghost border border-white/25"
                  >
                    <Icon name={copied ? "check" : "copy"} size={16} />
                    {copied ? t.planner.copied : t.planner.export}
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
                  {t.planner.addDestination}
                </h3>
                <form
                  onSubmit={handleAddStep}
                  className="mt-3 flex flex-col gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <label htmlFor="add-destination" className="sr-only">
                      {t.planner.addDestination}
                    </label>
                    <select
                      id="add-destination"
                      value={selectedDestination}
                      onChange={(event) => {
                        setSelectedDestination(event.target.value);
                        setAddError("");
                      }}
                      className="select"
                    >
                      <option value="">
                        {lang === "fr"
                          ? "Choisir une destination…"
                          : "Choose a destination…"}
                      </option>
                      {availableDestinations.map((destination) => (
                        <option key={destination.slug} value={destination.slug}>
                          {destination.name[lang]} — {regionById[destination.regionId].name[lang]}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="chevron-down"
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest/50"
                    />
                  </div>
                  <button type="submit" className="btn-primary shrink-0">
                    <Icon name="plus" size={17} />
                    {t.planner.addDestinationCta}
                  </button>
                </form>
                {addError ? (
                  <p className="mt-2 text-xs font-medium text-red-600">{addError}</p>
                ) : null}

                <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
                  {t.planner.steps}
                </h3>

                {active.steps.length === 0 ? (
                  <p className="mt-3 rounded-2xl border border-dashed border-forest/20 bg-beige-light p-6 text-center text-sm text-muted">
                    {t.planner.emptySteps}
                  </p>
                ) : (
                  <ol className="mt-4 space-y-4">
                    {active.steps.map((step, index) => {
                      const destination = destinationBySlug[step.destinationSlug];
                      if (!destination) return null;
                      return (
                        <li
                          key={step.id}
                          className="rounded-3xl border border-forest/10 bg-beige-light/60 p-4"
                        >
                          <div className="flex flex-col gap-4 sm:flex-row">
                            <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-beige-light">
                                {index + 1}
                              </span>
                              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-1 ring-forest/10 sm:h-20 sm:w-28">
                                <Photo
                                  photoKey={destination.slug}
                                  variant={destination.visual}
                                  seed={destination.slug}
                                  instance={`planner-${step.id}`}
                                  alt={destination.name[lang]}
                                  sizes="112px"
                                  className="h-full w-full"
                                />
                              </div>
                            </div>

                            <div className="flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <Link
                                    href={`/destinations/${destination.slug}`}
                                    className="text-lg font-semibold text-forest hover:text-gold-700"
                                  >
                                    {destination.name[lang]}
                                  </Link>
                                  <p className="text-xs uppercase tracking-widest text-muted">
                                    {regionById[destination.regionId].name[lang]}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => moveStep(active.id, step.id, "up")}
                                    disabled={index === 0}
                                    aria-label={t.planner.moveUp}
                                    title={t.planner.moveUp}
                                    className="grid h-8 w-8 place-items-center rounded-full border border-forest/15 bg-white text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-30"
                                  >
                                    <Icon name="arrow-up" size={14} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => moveStep(active.id, step.id, "down")}
                                    disabled={index === active.steps.length - 1}
                                    aria-label={t.planner.moveDown}
                                    title={t.planner.moveDown}
                                    className="grid h-8 w-8 place-items-center rounded-full border border-forest/15 bg-white text-forest transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-30"
                                  >
                                    <Icon name="arrow-down" size={14} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeStep(active.id, step.id)}
                                    aria-label={t.planner.remove}
                                    title={t.planner.remove}
                                    className="grid h-8 w-8 place-items-center rounded-full border border-forest/15 bg-white text-forest transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                                  >
                                    <Icon name="trash" size={14} />
                                  </button>
                                </div>
                              </div>

                              <label
                                htmlFor={`notes-${step.id}`}
                                className="mt-3 block text-xs font-semibold uppercase tracking-widest text-muted"
                              >
                                {t.planner.notes}
                              </label>
                              <textarea
                                id={`notes-${step.id}`}
                                value={step.notes}
                                onChange={(event) =>
                                  updateNotes(active.id, step.id, event.target.value)
                                }
                                placeholder={t.planner.notesPlaceholder}
                                rows={2}
                                className="input mt-1.5 resize-y"
                              />
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            </div>

            <div className="card p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-forest">
                <Icon name="calendar" size={20} className="text-gold-600" />
                {t.planner.summary}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {active.name} · {active.steps.length} {t.planner.totalSteps}
              </p>
              <ol className="mt-4 space-y-2">
                {active.steps.map((step, index) => {
                  const destination = destinationBySlug[step.destinationSlug];
                  return (
                    <li
                      key={step.id}
                      className="flex items-start gap-3 rounded-2xl bg-beige-light px-4 py-3 text-sm text-forest/85"
                    >
                      <span className="font-semibold text-gold-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="font-medium">
                          {destination ? destination.name[lang] : step.destinationSlug}
                        </span>
                        {step.notes ? (
                          <span className="mt-0.5 block text-xs text-muted">
                            {step.notes}
                          </span>
                        ) : null}
                      </span>
                    </li>
                  );
                })}
              </ol>
              {active.steps.length === 0 ? (
                <p className="mt-2 text-sm text-muted">{t.planner.emptySteps}</p>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
