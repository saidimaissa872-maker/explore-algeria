import type { Metadata } from "next";
import RegionsContent from "@/components/regions/RegionsContent";
import PageHero from "@/components/layout/PageHero";
import { regions } from "@/data/regions";

export const metadata: Metadata = {
  title: "Régions",
  description:
    "Explorez les grandes régions d'Algérie : Nord, Est, Ouest, Centre, Sud et Sahara, et découvrez leurs destinations associées."
};

export default function RegionsPage() {
  return (
    <>
      <PageHero
        page="regions"
        chips={regions.map((region) => ({
          href: `#${region.id}`,
          label: region.name
        }))}
      />
      <section className="section bg-beige">
        <div className="container-px">
          <RegionsContent />
        </div>
      </section>
    </>
  );
}
