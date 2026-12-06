import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Vision, mission et engagements d'Explore Algeria, plateforme de démonstration dédiée à la promotion du tourisme algérien."
};

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <section className="section bg-beige">
        <div className="container-px">
          <AboutContent />
        </div>
      </section>
    </>
  );
}
