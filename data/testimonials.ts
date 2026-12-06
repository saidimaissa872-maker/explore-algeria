import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    author: { fr: "Amina (exemple)", en: "Amina (example)" },
    origin: { fr: "Alger, Algérie", en: "Algiers, Algeria" },
    quote: {
      fr: "J'ai découvert des régions que je ne connaissais pas, avec des fiches claires et un planificateur très pratique.",
      en: "I discovered regions I didn't know, with clear pages and a very practical planner."
    },
    isExample: true
  },
  {
    id: "t2",
    author: { fr: "Lucas (exemple)", en: "Lucas (example)" },
    origin: { fr: "Lyon, France", en: "Lyon, France" },
    quote: {
      fr: "L'interface bilingue m'a aidé à préparer mon itinéraire entre Alger, Tipaza et le Sahara.",
      en: "The bilingual interface helped me plan my itinerary between Algiers, Tipaza and the Sahara."
    },
    isExample: true
  },
  {
    id: "t3",
    author: { fr: "Yacine (exemple)", en: "Yacine (example)" },
    origin: { fr: "Oran, Algérie", en: "Oran, Algeria" },
    quote: {
      fr: "J'aime pouvoir sauvegarder mes favoris et retrouver mes destinations au retour.",
      en: "I like being able to save favourites and find my destinations when I come back."
    },
    isExample: true
  }
];
