import type { Metadata } from "next";
import HomeContent from "@/components/home/HomeContent";

export const metadata: Metadata = {
  title: "Explore Algeria — Discover Algeria. Experience its beauty.",
  description:
    "Découvrez l'Algérie, une destination aux mille merveilles : destinations populaires, régions, expériences, culture, gastronomie et planificateur de voyage."
};

export default function HomePage() {
  return <HomeContent />;
}
