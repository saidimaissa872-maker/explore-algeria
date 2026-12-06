export type Lang = "fr" | "en";

export type Localized = {
  fr: string;
  en: string;
};

export type RegionId =
  | "nord"
  | "est"
  | "ouest"
  | "centre"
  | "sud"
  | "sahara";

export type CategoryId =
  | "plages"
  | "montagnes"
  | "desert"
  | "sites-historiques"
  | "patrimoine-culturel"
  | "villes"
  | "parcs-naturels";

export type VisualVariant =
  | "sea"
  | "mountain"
  | "desert"
  | "city"
  | "heritage"
  | "nature"
  | "coast";

export type PhotoMeta = {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  /** CSS object-position used when the photo is cropped in a card or banner. */
  position?: string;
};

export type SourceRef = {
  label: string;
  url: string;
  /** null = information non vérifiée (contenu de démonstration). */
  verifiedAt: string | null;
  isOfficial: boolean;
};

export type LocalizedList = {
  fr: string[];
  en: string[];
};

export type UsefulInfoItem = {
  label: Localized;
  value: Localized;
};

export type Destination = {
  id: string;
  slug: string;
  name: Localized;
  regionId: RegionId;
  categories: CategoryId[];
  short: Localized;
  description: Localized;
  location: Localized;
  attractions: LocalizedList;
  activities: LocalizedList;
  tips: LocalizedList;
  usefulInfo: UsefulInfoItem[];
  sources: SourceRef[];
  /** Coordinates are intentionally omitted until verified by an official source. */
  coordinates: null;
  visual: VisualVariant;
  featured: boolean;
  popular: boolean;
  isDemo: true;
};

export type Region = {
  id: RegionId;
  name: Localized;
  short: Localized;
  description: Localized;
  visual: VisualVariant;
};

export type Experience = {
  id: string;
  title: Localized;
  description: Localized;
  categories: CategoryId[];
  visual: VisualVariant;
};

export type CultureEntry = {
  id: string;
  title: Localized;
  description: Localized;
  highlights: LocalizedList;
  visual: VisualVariant;
};

export type Testimonial = {
  id: string;
  author: Localized;
  origin: Localized;
  quote: Localized;
  /** Always true for fictional examples. */
  isExample: true;
};

export type TripStep = {
  id: string;
  destinationSlug: string;
  notes: string;
};

export type Trip = {
  id: string;
  name: string;
  steps: TripStep[];
  createdAt: string;
  updatedAt: string;
};
