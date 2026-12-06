import type { Metadata } from "next";
import DestinationsExplorer from "@/components/destinations/DestinationsExplorer";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Catalogue des destinations touristiques algériennes : recherche par nom, filtrage par région et catégorie, tri et fiches détaillées."
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero page="destinations" />
      <section className="section bg-beige">
        <div className="container-px">
          <DestinationsExplorer />
        </div>
      </section>
    </>
  );
}
