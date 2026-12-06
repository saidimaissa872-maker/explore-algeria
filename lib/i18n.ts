import type { Lang } from "@/types";

export const LANGUAGES: { code: Lang; label: string; native: string }[] = [
  { code: "fr", label: "Français", native: "FR" },
  { code: "en", label: "English", native: "EN" }
];

export type Dictionary = typeof dictionaries.fr;

export const dictionaries = {
  fr: {
    meta: {
      siteName: "Explore Algeria",
      tagline: "Discover Algeria. Experience its beauty.",
      description:
        "Explore Algeria : plateforme touristique bilingue pour découvrir les destinations, régions, expériences et patrimoine de l'Algérie."
    },
    nav: {
      home: "Accueil",
      destinations: "Destinations",
      regions: "Régions",
      experiences: "Expériences",
      culture: "Culture",
      about: "À propos",
      planner: "Mon voyage",
      favorites: "Favoris",
      contact: "Contact",
      explore: "Explorer",
      menu: "Menu",
      close: "Fermer"
    },
    common: {
      demoBadge: "Contenu de démonstration",
      sourceTitle: "Sources et vérification",
      notVerified: "Non vérifiée",
      official: "Source officielle",
      readMore: "Découvrir",
      viewAll: "Tout voir",
      viewDestination: "Voir la fiche",
      search: "Rechercher",
      searchPlaceholder: "Rechercher une destination…",
      allRegions: "Toutes les régions",
      allCategories: "Toutes les catégories",
      region: "Région",
      category: "Catégorie",
      sort: "Trier",
      sortAz: "Nom (A → Z)",
      sortZa: "Nom (Z → A)",
      results: "résultat(s)",
      noResults: "Aucune destination ne correspond à votre recherche.",
      resetFilters: "Réinitialiser les filtres",
      previous: "Précédent",
      next: "Suivant",
      page: "Page",
      loading: "Chargement…",
      addFavorite: "Ajouter aux favoris",
      removeFavorite: "Retirer des favoris",
      inFavorites: "Dans vos favoris",
      addToTrip: "Ajouter à mon voyage",
      addedToTrip: "Ajouté au voyage",
      tips: "Conseils pratiques",
      attractions: "Attractions principales",
      activities: "Activités touristiques",
      usefulInfo: "Informations utiles",
      location: "Localisation",
      gallery: "Galerie",
      similar: "Destinations similaires",
      backToDestinations: "Retour aux destinations",
      mapUnavailable:
        "La carte sera affichée lorsque les coordonnées géographiques auront été vérifiées auprès d'une source officielle.",
      sourceNote:
        "Les fiches sont des contenus de démonstration. Les informations sensibles (tarifs, horaires, coordonnées) ne sont volontairement pas inventées.",
      required: "obligatoire",
      optional: "facultatif",
      error: "Une erreur est survenue.",
      home: "Accueil",
      destinationsCount: "destinations"
    },
    home: {
      heroKicker: "Algérie · Tourisme",
      heroTitle: "Découvrez l'Algérie, une destination aux mille merveilles.",
      heroSubtitle:
        "Des côtes méditerranéennes aux dunes du Sahara, explorez un patrimoine millénaire, des paysages spectaculaires et une hospitalité authentique.",
      heroSearchLabel: "Où souhaitez-vous aller ?",
      heroSearchCta: "Rechercher",
      popularKicker: "À ne pas manquer",
      popularTitle: "Destinations populaires",
      popularSubtitle:
        "Une sélection de lieux emblématiques à travers le pays.",
      regionsKicker: "Explorer",
      regionsTitle: "Explorer par région",
      regionsSubtitle:
        "Du littoral méditerranéen aux grands espaces sahariens.",
      experiencesKicker: "Vivre l'Algérie",
      experiencesTitle: "Expériences touristiques",
      experiencesSubtitle:
        "Des expériences pensées pour les voyageurs curieux.",
      natureKicker: "Plein air",
      natureTitle: "Nature et aventure",
      natureSubtitle:
        "Randonnées, grands espaces, littoral et désert : l'Algérie se vit aussi dehors.",
      cultureKicker: "Patrimoine",
      cultureTitle: "Culture et patrimoine",
      cultureSubtitle:
        "Un héritage millénaire, entre histoire, artisanat et traditions vivantes.",
      gastronomyKicker: "Saveurs",
      gastronomyTitle: "Gastronomie algérienne",
      gastronomySubtitle:
        "Un voyage culinaire entre Méditerranée, terres intérieures et Sahara.",
      whyKicker: "Pourquoi l'Algérie",
      whyTitle: "Pourquoi choisir l'Algérie ?",
      whySubtitle:
        "Un pays vaste, divers et accueillant, à découvrir à votre rythme.",
      testimonialsKicker: "Témoignages",
      testimonialsTitle: "Ils racontent leur voyage",
      testimonialsNote:
        "Témoignages d'exemple, fictifs, fournis uniquement pour illustrer l'interface.",
      ctaTitle: "Préparez votre prochain voyage",
      ctaSubtitle:
        "Sélectionnez vos destinations favorites et organisez votre itinéraire en quelques minutes.",
      ctaButton: "Ouvrir le planificateur",
      ctaSecondary: "Voir les destinations"
    },
    why: [
      {
        title: "Une diversité exceptionnelle",
        text: "Mer, montagnes, hauts plateaux, oasis et Sahara : plusieurs voyages en un seul pays."
      },
      {
        title: "Un patrimoine millénaire",
        text: "Des sites archéologiques, des médinas et une architecture qui racontent des millénaires d'histoire."
      },
      {
        title: "Une hospitalité authentique",
        text: "Un accueil chaleureux et une culture du partage au quotidien."
      },
      {
        title: "Des expériences variées",
        text: "Culture, nature, aventure, gastronomie et détente pour tous les profils de voyageurs."
      }
    ],
    destinations: {
      title: "Destinations",
      subtitle:
        "Explorez le catalogue des destinations algériennes, filtrez par région et par catégorie, puis ouvrez chaque fiche détaillée.",
      filterLabel: "Filtrer les destinations",
      nameSearch: "Recherche par nom"
    },
    destination: {
      addFavorite: "Ajouter aux favoris",
      addToTrip: "Ajouter à mon voyage",
      demoNotice:
        "Cette fiche est un contenu de démonstration. Les tarifs, horaires, disponibilités et coordonnées ne sont pas renseignés afin de ne pas diffuser d'informations non vérifiées."
    },
    regions: {
      title: "Explorer les régions",
      subtitle:
        "Six grandes régions pour comprendre la diversité du territoire algérien.",
      destinationsIn: "Destinations de la région"
    },
    experiences: {
      title: "Expériences touristiques",
      subtitle:
        "Choisissez l'expérience qui correspond à votre façon de voyager.",
      related: "Destinations associées"
    },
    culture: {
      title: "Culture et patrimoine",
      subtitle:
        "Gastronomie, traditions, artisanat, architecture, musique et sites historiques : l'âme de l'Algérie."
    },
    planner: {
      title: "Planificateur de voyage",
      subtitle:
        "Créez un voyage, ajoutez des destinations, réordonnez vos étapes et ajoutez vos notes. Tout est sauvegardé automatiquement sur cet appareil.",
      create: "Créer un voyage",
      tripName: "Nom du voyage",
      tripNamePlaceholder: "Ex. : Escale méditerranéenne",
      createButton: "Créer",
      cancel: "Annuler",
      deleteTrip: "Supprimer le voyage",
      deleteTripConfirm: "Supprimer ce voyage ? Cette action est irréversible.",
      noTrips: "Vous n'avez pas encore de voyage. Créez-en un pour commencer.",
      selectTrip: "Voyages",
      addDestination: "Ajouter une destination",
      addDestinationCta: "Ajouter l'étape",
      steps: "Étapes",
      step: "Étape",
      notes: "Notes personnelles",
      notesPlaceholder: "Ajoutez une note pour cette étape…",
      moveUp: "Monter",
      moveDown: "Descendre",
      remove: "Retirer",
      summary: "Résumé du voyage",
      emptySteps: "Aucune étape pour le moment. Ajoutez une destination.",
      saved: "Sauvegarde automatique activée",
      totalSteps: "étape(s)",
      nameRequired: "Veuillez saisir un nom de voyage.",
      alreadyAdded: "Cette destination est déjà dans le voyage.",
      export: "Copier le résumé",
      copied: "Résumé copié !",
      altAdd: "Ajouter",
      destinationsAvailable: "Destinations disponibles"
    },
    favorites: {
      title: "Mes favoris",
      subtitle:
        "Retrouvez ici les destinations que vous avez sauvegardées. Vos favoris sont conservés sur cet appareil.",
      empty:
        "Vous n'avez pas encore de favoris. Explorez les destinations et ajoutez vos préférées.",
      browse: "Explorer les destinations",
      count: "favori(s)"
    },
    about: {
      title: "À propos d'Explore Algeria",
      subtitle:
        "Une plateforme digitale dédiée à la découverte du tourisme algérien.",
      visionTitle: "Notre vision",
      visionText:
        "Faire rayonner la richesse touristique de l'Algérie auprès des visiteurs locaux et internationaux, avec une expérience numérique moderne, claire et respectueuse des sources.",
      missionTitle: "Notre mission",
      missionText:
        "Centraliser des contenus de découverte, faciliter la préparation de voyage et valoriser la diversité des régions, tout en distinguant clairement les informations vérifiées des contenus de démonstration.",
      objectivesTitle: "Nos objectifs",
      objectives: [
        "Présenter les destinations et régions de façon claire et attractive.",
        "Aider les voyageurs à préparer un itinéraire personnalisé.",
        "Mettre en avant culture, patrimoine, nature et gastronomie.",
        "Adopter une démarche de transparence sur les sources et la vérification."
      ],
      valuesTitle: "Nos engagements",
      values: [
        {
          title: "Transparence",
          text: "Chaque contenu de démonstration est identifié comme tel, sans fausse information officielle."
        },
        {
          title: "Accessibilité",
          text: "Une interface responsive, lisible et utilisable par tous."
        },
        {
          title: "Évolutivité",
          text: "Une architecture prête pour l'arabe, le RTL et de nouvelles destinations."
        }
      ],
      notice:
        "Explore Algeria est un projet de démonstration. Il n'est pas affilié à un organisme officiel et ne présente aucun partenariat réel."
    },
    contact: {
      title: "Contactez-nous",
      subtitle:
        "Une question, une suggestion ou une destination à proposer ? Écrivez-nous.",
      name: "Nom complet",
      email: "Adresse e-mail",
      subject: "Sujet",
      message: "Message",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "vous@exemple.com",
      subjectPlaceholder: "Objet de votre message",
      messagePlaceholder: "Écrivez votre message…",
      send: "Envoyer le message",
      sending: "Envoi en cours…",
      success:
        "Votre message a été validé et enregistré localement. Aucun service d'envoi d'e-mails n'est configuré : aucun e-mail réel n'a été envoyé.",
      error:
        "Le message n'a pas pu être traité. Vérifiez le formulaire puis réessayez.",
      requiredField: "Ce champ est obligatoire.",
      invalidEmail: "Veuillez saisir une adresse e-mail valide.",
      tooShort: "Le message doit contenir au moins 20 caractères.",
      formNote:
        "Ce formulaire valide vos champs et affiche un message de confirmation. Il n'envoie pas d'e-mail tant qu'un service n'est pas configuré.",
      infoTitle: "Informations",
      infoNote:
        "Ce projet est une démonstration : aucune adresse postale, téléphone ou e-mail officiel n'est renseigné.",
      subjectOptions: {
        general: "Question générale",
        suggestion: "Suggestion de destination",
        content: "Signalement de contenu",
        partnership: "Partenariat (démonstration)"
      }
    },
    footer: {
      about:
        "Explore Algeria est une plateforme de démonstration qui met en valeur les destinations touristiques algériennes.",
      explore: "Explorer",
      practical: "Pratique",
      legal: "Informations",
      legalNotice: "Mentions légales",
      privacy: "Confidentialité",
      sources: "Sources et vérification",
      disclaimer:
        "Projet de démonstration. Aucun partenariat officiel ni donnée tarifaire réelle.",
      rights: "Tous droits réservés.",
      madeWith: "Conçu pour valoriser le tourisme algérien."
    },
    notFound: {
      code: "404",
      title: "Page introuvable",
      text: "La page que vous recherchez n'existe pas ou a été déplacée.",
      home: "Retour à l'accueil",
      destinations: "Voir les destinations"
    }
  },
  en: {
    meta: {
      siteName: "Explore Algeria",
      tagline: "Discover Algeria. Experience its beauty.",
      description:
        "Explore Algeria: a bilingual tourism platform to discover destinations, regions, experiences and heritage across Algeria."
    },
    nav: {
      home: "Home",
      destinations: "Destinations",
      regions: "Regions",
      experiences: "Experiences",
      culture: "Culture",
      about: "About",
      planner: "My trip",
      favorites: "Favorites",
      contact: "Contact",
      explore: "Explore",
      menu: "Menu",
      close: "Close"
    },
    common: {
      demoBadge: "Demo content",
      sourceTitle: "Sources & verification",
      notVerified: "Not verified",
      official: "Official source",
      readMore: "Discover",
      viewAll: "View all",
      viewDestination: "View details",
      search: "Search",
      searchPlaceholder: "Search for a destination…",
      allRegions: "All regions",
      allCategories: "All categories",
      region: "Region",
      category: "Category",
      sort: "Sort",
      sortAz: "Name (A → Z)",
      sortZa: "Name (Z → A)",
      results: "result(s)",
      noResults: "No destination matches your search.",
      resetFilters: "Reset filters",
      previous: "Previous",
      next: "Next",
      page: "Page",
      loading: "Loading…",
      addFavorite: "Add to favorites",
      removeFavorite: "Remove from favorites",
      inFavorites: "In your favorites",
      addToTrip: "Add to my trip",
      addedToTrip: "Added to trip",
      tips: "Practical tips",
      attractions: "Main attractions",
      activities: "Tourist activities",
      usefulInfo: "Useful information",
      location: "Location",
      gallery: "Gallery",
      similar: "Similar destinations",
      backToDestinations: "Back to destinations",
      mapUnavailable:
        "The map will be displayed once geographic coordinates have been verified through an official source.",
      sourceNote:
        "These pages are demo content. Sensitive details (prices, opening hours, coordinates) are intentionally not invented.",
      required: "required",
      optional: "optional",
      error: "Something went wrong.",
      home: "Home",
      destinationsCount: "destinations"
    },
    home: {
      heroKicker: "Algeria · Tourism",
      heroTitle: "Discover Algeria, a destination of a thousand wonders.",
      heroSubtitle:
        "From Mediterranean shores to the Sahara dunes, explore millennia of heritage, spectacular landscapes and authentic hospitality.",
      heroSearchLabel: "Where would you like to go?",
      heroSearchCta: "Search",
      popularKicker: "Must-see",
      popularTitle: "Popular destinations",
      popularSubtitle: "A selection of iconic places across the country.",
      regionsKicker: "Explore",
      regionsTitle: "Explore by region",
      regionsSubtitle: "From the Mediterranean coast to the vast Sahara.",
      experiencesKicker: "Live Algeria",
      experiencesTitle: "Tourist experiences",
      experiencesSubtitle: "Experiences designed for curious travellers.",
      natureKicker: "Outdoors",
      natureTitle: "Nature and adventure",
      natureSubtitle:
        "Hiking, wide open spaces, coastline and desert: Algeria is also lived outdoors.",
      cultureKicker: "Heritage",
      cultureTitle: "Culture and heritage",
      cultureSubtitle:
        "A millennia-old legacy of history, crafts and living traditions.",
      gastronomyKicker: "Flavours",
      gastronomyTitle: "Algerian gastronomy",
      gastronomySubtitle:
        "A culinary journey between the Mediterranean, inland regions and the Sahara.",
      whyKicker: "Why Algeria",
      whyTitle: "Why choose Algeria?",
      whySubtitle:
        "A vast, diverse and welcoming country to discover at your own pace.",
      testimonialsKicker: "Testimonials",
      testimonialsTitle: "They share their journey",
      testimonialsNote:
        "Example testimonials, fictional, provided only to illustrate the interface.",
      ctaTitle: "Plan your next journey",
      ctaSubtitle:
        "Select your favourite destinations and organise your itinerary in minutes.",
      ctaButton: "Open the planner",
      ctaSecondary: "Browse destinations"
    },
    why: [
      {
        title: "Exceptional diversity",
        text: "Sea, mountains, high plateaus, oases and the Sahara: many journeys in a single country."
      },
      {
        title: "Millennia of heritage",
        text: "Archaeological sites, medinas and architecture telling thousands of years of history."
      },
      {
        title: "Authentic hospitality",
        text: "A warm welcome and a daily culture of sharing."
      },
      {
        title: "Varied experiences",
        text: "Culture, nature, adventure, gastronomy and relaxation for every traveller."
      }
    ],
    destinations: {
      title: "Destinations",
      subtitle:
        "Explore the catalogue of Algerian destinations, filter by region and category, then open each detailed page.",
      filterLabel: "Filter destinations",
      nameSearch: "Search by name"
    },
    destination: {
      addFavorite: "Add to favorites",
      addToTrip: "Add to my trip",
      demoNotice:
        "This page is demo content. Prices, opening hours, availability and coordinates are not provided in order to avoid publishing unverified information."
    },
    regions: {
      title: "Explore the regions",
      subtitle:
        "Six major regions to understand the diversity of the Algerian territory.",
      destinationsIn: "Destinations in this region"
    },
    experiences: {
      title: "Tourist experiences",
      subtitle: "Choose the experience that matches the way you travel.",
      related: "Related destinations"
    },
    culture: {
      title: "Culture and heritage",
      subtitle:
        "Gastronomy, traditions, crafts, architecture, music and historical sites: the soul of Algeria."
    },
    planner: {
      title: "Trip planner",
      subtitle:
        "Create a trip, add destinations, reorder your stops and add notes. Everything is saved automatically on this device.",
      create: "Create a trip",
      tripName: "Trip name",
      tripNamePlaceholder: "E.g. Mediterranean getaway",
      createButton: "Create",
      cancel: "Cancel",
      deleteTrip: "Delete trip",
      deleteTripConfirm: "Delete this trip? This action cannot be undone.",
      noTrips: "You don't have any trip yet. Create one to get started.",
      selectTrip: "Trips",
      addDestination: "Add a destination",
      addDestinationCta: "Add stop",
      steps: "Stops",
      step: "Stop",
      notes: "Personal notes",
      notesPlaceholder: "Add a note for this stop…",
      moveUp: "Move up",
      moveDown: "Move down",
      remove: "Remove",
      summary: "Trip summary",
      emptySteps: "No stops yet. Add a destination.",
      saved: "Auto-save enabled",
      totalSteps: "stop(s)",
      nameRequired: "Please enter a trip name.",
      alreadyAdded: "This destination is already in the trip.",
      export: "Copy summary",
      copied: "Summary copied!",
      altAdd: "Add",
      destinationsAvailable: "Available destinations"
    },
    favorites: {
      title: "My favorites",
      subtitle:
        "Find the destinations you saved here. Your favorites are kept on this device.",
      empty:
        "You don't have any favorites yet. Explore destinations and add your favourites.",
      browse: "Browse destinations",
      count: "favourite(s)"
    },
    about: {
      title: "About Explore Algeria",
      subtitle:
        "A digital platform dedicated to discovering Algerian tourism.",
      visionTitle: "Our vision",
      visionText:
        "Showcase Algeria's tourism wealth to local and international visitors through a modern, clear digital experience that respects sources.",
      missionTitle: "Our mission",
      missionText:
        "Centralise discovery content, make trip planning easier and highlight the diversity of regions, while clearly separating verified information from demo content.",
      objectivesTitle: "Our objectives",
      objectives: [
        "Present destinations and regions in a clear and attractive way.",
        "Help travellers prepare a personalised itinerary.",
        "Highlight culture, heritage, nature and gastronomy.",
        "Be transparent about sources and verification."
      ],
      valuesTitle: "Our commitments",
      values: [
        {
          title: "Transparency",
          text: "Every demo content is labelled, with no fake official information."
        },
        {
          title: "Accessibility",
          text: "A responsive, readable and usable interface for everyone."
        },
        {
          title: "Scalability",
          text: "An architecture ready for Arabic, RTL and new destinations."
        }
      ],
      notice:
        "Explore Algeria is a demo project. It is not affiliated with any official body and presents no real partnership."
    },
    contact: {
      title: "Contact us",
      subtitle:
        "A question, a suggestion or a destination to recommend? Write to us.",
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      subjectPlaceholder: "Topic of your message",
      messagePlaceholder: "Write your message…",
      send: "Send message",
      sending: "Sending…",
      success:
        "Your message was validated and stored locally. No email service is configured: no real email was sent.",
      error: "The message could not be processed. Check the form and try again.",
      requiredField: "This field is required.",
      invalidEmail: "Please enter a valid email address.",
      tooShort: "The message must be at least 20 characters long.",
      formNote:
        "This form validates your fields and shows a confirmation message. It does not send email until a service is configured.",
      infoTitle: "Information",
      infoNote:
        "This project is a demo: no official postal address, phone or email is provided.",
      subjectOptions: {
        general: "General question",
        suggestion: "Destination suggestion",
        content: "Content report",
        partnership: "Partnership (demo)"
      }
    },
    footer: {
      about:
        "Explore Algeria is a demo platform highlighting Algerian tourist destinations.",
      explore: "Explore",
      practical: "Practical",
      legal: "Information",
      legalNotice: "Legal notice",
      privacy: "Privacy",
      sources: "Sources & verification",
      disclaimer:
        "Demo project. No official partnership or real pricing data.",
      rights: "All rights reserved.",
      madeWith: "Designed to showcase Algerian tourism."
    },
    notFound: {
      code: "404",
      title: "Page not found",
      text: "The page you are looking for does not exist or has been moved.",
      home: "Back home",
      destinations: "View destinations"
    }
  }
} as const;

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang] as Dictionary;
}

export function localized(value: { fr: string; en: string }, lang: Lang): string {
  return value[lang];
}
