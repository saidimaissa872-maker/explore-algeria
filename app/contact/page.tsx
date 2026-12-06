import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Explore Algeria : formulaire avec validation des champs et messages de confirmation. Aucun envoi réel d'e-mail sans service configuré."
};

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <section className="section bg-beige">
        <div className="container-px">
          <ContactContent />
        </div>
      </section>
    </>
  );
}
