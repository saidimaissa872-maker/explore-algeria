import type { Metadata } from "next";
import CultureContent from "@/components/culture/CultureContent";
import PageHero from "@/components/layout/PageHero";
import { culture } from "@/data/culture";

export const metadata: Metadata = {
  title: "Culture et patrimoine",
  description:
    "Gastronomie algérienne, traditions, artisanat, architecture, musique, patrimoine historique, monuments et sites archéologiques."
};

export default function CulturePage() {
  return (
    <>
      <PageHero
        page="culture"
        chips={culture.map((entry) => ({
          href: `#${entry.id}`,
          label: entry.title
        }))}
      />
      <section className="section bg-beige">
        <div className="container-px">
          <CultureContent />
        </div>
      </section>
    </>
  );
}
