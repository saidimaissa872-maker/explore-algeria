import type { Metadata } from "next";
import ExperiencesContent from "@/components/experiences/ExperiencesContent";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Expériences",
  description:
    "Expériences touristiques en Algérie : tourisme balnéaire, randonnées, tourisme saharien, camping, découverte culturelle, gastronomie, histoire et aventure."
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero page="experiences" />
      <section className="section bg-beige">
        <div className="container-px">
          <ExperiencesContent />
        </div>
      </section>
    </>
  );
}
