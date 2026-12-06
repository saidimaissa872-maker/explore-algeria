import type { Metadata } from "next";
import PlannerContent from "@/components/planner/PlannerContent";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Planificateur de voyage",
  description:
    "Créez un voyage, ajoutez des destinations, réordonnez vos étapes, ajoutez des notes et visualisez le résumé. Sauvegarde automatique."
};

export default function PlannerPage() {
  return (
    <>
      <PageHero page="planner" />
      <section className="section bg-beige">
        <div className="container-px">
          <PlannerContent />
        </div>
      </section>
    </>
  );
}
