import type { Metadata } from "next";
import FavoritesContent from "@/components/favorites/FavoritesContent";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Favoris",
  description:
    "Retrouvez les destinations que vous avez sauvegardées. Vos favoris sont conservés sur votre appareil."
};

export default function FavoritesPage() {
  return (
    <>
      <PageHero page="favorites" />
      <section className="section bg-beige">
        <div className="container-px">
          <FavoritesContent />
        </div>
      </section>
    </>
  );
}
