"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import { dictionaries, getDictionary, type Dictionary } from "@/lib/i18n";
import { readStorage, writeStorage } from "@/lib/storage";
import type { Lang, Trip, TripStep } from "@/types";

const LANG_KEY = "ea:lang";
const FAVORITES_KEY = "ea:favorites";
const TRIPS_KEY = "ea:trips";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
  ready: boolean;
};

type FavoritesContextValue = {
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  removeFavorite: (slug: string) => void;
  clearFavorites: () => void;
  ready: boolean;
};

type PlannerContextValue = {
  trips: Trip[];
  activeTripId: string | null;
  activeTrip: Trip | null;
  createTrip: (name: string) => void;
  deleteTrip: (id: string) => void;
  selectTrip: (id: string) => void;
  addStep: (tripId: string, destinationSlug: string) => boolean;
  addToActiveTrip: (destinationSlug: string, fallbackName: string) => void;
  removeStep: (tripId: string, stepId: string) => void;
  moveStep: (tripId: string, stepId: string, direction: "up" | "down") => void;
  updateNotes: (tripId: string, stepId: string, notes: string) => void;
  ready: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const PlannerContext = createContext<PlannerContextValue | null>(null);

function createStep(destinationSlug: string): TripStep {
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `step-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    destinationSlug,
    notes: ""
  };
}

function createTripRecord(name: string): Trip {
  const now = new Date().toISOString();
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `trip-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    steps: [],
    createdAt: now,
    updatedAt: now
  };
}

export default function AppProviders({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  const [langReady, setLangReady] = useState(false);

  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);

  const [trips, setTrips] = useState<Trip[]>([]);
  const [activeTripId, setActiveTripId] = useState<string | null>(null);
  const [plannerReady, setPlannerReady] = useState(false);

  useEffect(() => {
    const storedLang = readStorage<Lang>(LANG_KEY, "fr");
    if (storedLang === "fr" || storedLang === "en") {
      setLangState(storedLang);
    }
    setLangReady(true);

    setFavorites(readStorage<string[]>(FAVORITES_KEY, []));

    const stored = readStorage<{ trips: Trip[]; activeTripId: string | null }>(
      TRIPS_KEY,
      { trips: [], activeTripId: null }
    );
    setTrips(Array.isArray(stored.trips) ? stored.trips : []);
    const firstTripId =
      Array.isArray(stored.trips) && stored.trips.length > 0
        ? stored.trips[0].id
        : null;
    setActiveTripId(stored.activeTripId ?? firstTripId);
    setFavoritesReady(true);
    setPlannerReady(true);
  }, []);

  useEffect(() => {
    if (!langReady) return;
    writeStorage(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang as string) === "ar" ? "rtl" : "ltr";
  }, [lang, langReady]);

  useEffect(() => {
    if (!favoritesReady) return;
    writeStorage(FAVORITES_KEY, favorites);
  }, [favorites, favoritesReady]);

  useEffect(() => {
    if (!plannerReady) return;
    writeStorage(TRIPS_KEY, { trips, activeTripId });
  }, [trips, activeTripId, plannerReady]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const removeFavorite = useCallback((slug: string) => {
    setFavorites((prev) => prev.filter((item) => item !== slug));
  }, []);

  const clearFavorites = useCallback(() => setFavorites([]), []);

  const createTrip = useCallback((name: string) => {
    const trip = createTripRecord(name.trim());
    setTrips((prev) => [...prev, trip]);
    setActiveTripId(trip.id);
  }, []);

  const deleteTrip = useCallback((id: string) => {
    setTrips((prev) => {
      const next = prev.filter((trip) => trip.id !== id);
      setActiveTripId((current) =>
        current === id ? (next[0]?.id ?? null) : current
      );
      return next;
    });
  }, []);

  const selectTrip = useCallback((id: string) => setActiveTripId(id), []);

  const addStep = useCallback((tripId: string, destinationSlug: string) => {
    let added = false;
    setTrips((prev) =>
      prev.map((trip) => {
        if (trip.id !== tripId) return trip;
        if (trip.steps.some((step) => step.destinationSlug === destinationSlug)) {
          return trip;
        }
        added = true;
        return {
          ...trip,
          steps: [...trip.steps, createStep(destinationSlug)],
          updatedAt: new Date().toISOString()
        };
      })
    );
    return added;
  }, []);

  const addToActiveTrip = useCallback(
    (destinationSlug: string, fallbackName: string) => {
      const existing = activeTripId
        ? trips.find((trip) => trip.id === activeTripId)
        : undefined;

      if (existing) {
        if (
          existing.steps.some(
            (step) => step.destinationSlug === destinationSlug
          )
        ) {
          return;
        }
        setTrips((prev) =>
          prev.map((trip) =>
            trip.id === existing.id
              ? {
                  ...trip,
                  steps: [...trip.steps, createStep(destinationSlug)],
                  updatedAt: new Date().toISOString()
                }
              : trip
          )
        );
        return;
      }

      const trip = createTripRecord(fallbackName);
      trip.steps.push(createStep(destinationSlug));
      setTrips((prev) => [...prev, trip]);
      setActiveTripId(trip.id);
    },
    [activeTripId, trips]
  );

  const removeStep = useCallback((tripId: string, stepId: string) => {
    setTrips((prev) =>
      prev.map((trip) =>
        trip.id === tripId
          ? {
              ...trip,
              steps: trip.steps.filter((step) => step.id !== stepId),
              updatedAt: new Date().toISOString()
            }
          : trip
      )
    );
  }, []);

  const moveStep = useCallback(
    (tripId: string, stepId: string, direction: "up" | "down") => {
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          const index = trip.steps.findIndex((step) => step.id === stepId);
          if (index === -1) return trip;
          const target = direction === "up" ? index - 1 : index + 1;
          if (target < 0 || target >= trip.steps.length) return trip;
          const steps = [...trip.steps];
          const [moved] = steps.splice(index, 1);
          steps.splice(target, 0, moved);
          return { ...trip, steps, updatedAt: new Date().toISOString() };
        })
      );
    },
    []
  );

  const updateNotes = useCallback(
    (tripId: string, stepId: string, notes: string) => {
      setTrips((prev) =>
        prev.map((trip) =>
          trip.id === tripId
            ? {
                ...trip,
                steps: trip.steps.map((step) =>
                  step.id === stepId ? { ...step, notes } : step
                ),
                updatedAt: new Date().toISOString()
              }
            : trip
        )
      );
    },
    []
  );

  const languageValue = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: getDictionary(lang),
      ready: langReady
    }),
    [lang, setLang, langReady]
  );

  const favoritesValue = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite: (slug: string) => favorites.includes(slug),
      toggleFavorite,
      removeFavorite,
      clearFavorites,
      ready: favoritesReady
    }),
    [favorites, toggleFavorite, removeFavorite, clearFavorites, favoritesReady]
  );

  const activeTrip =
    trips.find((trip) => trip.id === activeTripId) ?? null;

  const plannerValue = useMemo<PlannerContextValue>(
    () => ({
      trips,
      activeTripId,
      activeTrip,
      createTrip,
      deleteTrip,
      selectTrip,
      addStep,
      addToActiveTrip,
      removeStep,
      moveStep,
      updateNotes,
      ready: plannerReady
    }),
    [
      trips,
      activeTripId,
      activeTrip,
      createTrip,
      deleteTrip,
      selectTrip,
      addStep,
      addToActiveTrip,
      removeStep,
      moveStep,
      updateNotes,
      plannerReady
    ]
  );

  return (
    <LanguageContext.Provider value={languageValue}>
      <FavoritesContext.Provider value={favoritesValue}>
        <PlannerContext.Provider value={plannerValue}>
          {children}
        </PlannerContext.Provider>
      </FavoritesContext.Provider>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within AppProviders");
  return ctx;
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within AppProviders");
  return ctx;
}

export function usePlanner(): PlannerContextValue {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error("usePlanner must be used within AppProviders");
  return ctx;
}

export { dictionaries };
