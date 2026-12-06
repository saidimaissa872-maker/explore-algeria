import { existsSync } from "node:fs";
import { join } from "node:path";
import { destinations } from "../data/destinations";
import { regions, regionById } from "../data/regions";
import { categories, categoryById } from "../data/categories";
import { experiences } from "../data/experiences";
import { culture } from "../data/culture";
import {
  culturePhoto,
  experiencePhoto,
  photos,
  regionPhoto
} from "../data/photos";
import { dictionaries } from "../lib/i18n";

const errors: string[] = [];

function assert(condition: boolean, message: string) {
  if (!condition) errors.push(message);
}

assert(destinations.length === 13, `Expected 13 destinations, got ${destinations.length}`);
assert(regions.length === 6, `Expected 6 regions, got ${regions.length}`);
assert(categories.length === 7, `Expected 7 categories, got ${categories.length}`);
assert(experiences.length === 8, `Expected 8 experiences, got ${experiences.length}`);

const ids = new Set<string>();
const slugs = new Set<string>();

for (const destination of destinations) {
  assert(!ids.has(destination.id), `Duplicate id: ${destination.id}`);
  assert(!slugs.has(destination.slug), `Duplicate slug: ${destination.slug}`);
  ids.add(destination.id);
  slugs.add(destination.slug);

  assert(Boolean(regionById[destination.regionId]), `Unknown region for ${destination.slug}`);
  assert(destination.categories.length > 0, `No categories for ${destination.slug}`);
  for (const category of destination.categories) {
    assert(Boolean(categoryById[category]), `Unknown category ${category} for ${destination.slug}`);
  }

  assert(destination.attractions.fr.length > 0, `No attractions for ${destination.slug}`);
  assert(destination.activities.fr.length > 0, `No activities for ${destination.slug}`);
  assert(destination.tips.fr.length > 0, `No tips for ${destination.slug}`);
  assert(destination.usefulInfo.length > 0, `No useful info for ${destination.slug}`);
  assert(destination.sources.length > 0, `No sources for ${destination.slug}`);

  for (const source of destination.sources) {
    assert(source.url.startsWith("http"), `Invalid source URL for ${destination.slug}`);
    assert(typeof source.isOfficial === "boolean", `Missing isOfficial for ${destination.slug}`);
    assert(
      source.verifiedAt === null || !Number.isNaN(Date.parse(source.verifiedAt)),
      `Invalid verification date for ${destination.slug}`
    );
  }

  assert(destination.coordinates === null, `Coordinates must stay null until verified (${destination.slug})`);
  assert(destination.isDemo === true, `Destination must be marked as demo (${destination.slug})`);
  assert(destination.name.fr.length > 0 && destination.name.en.length > 0, `Missing bilingual name for ${destination.slug}`);
  assert(Boolean(photos[destination.slug]), `No photo metadata for ${destination.slug}`);
}

for (const region of regions) {
  assert(Boolean(photos[regionPhoto[region.id]]), `No photo metadata for region ${region.id}`);
}

for (const experience of experiences) {
  assert(
    Boolean(photos[experiencePhoto[experience.id]]),
    `No photo metadata for experience ${experience.id}`
  );
}

for (const entry of culture) {
  assert(Boolean(photos[culturePhoto[entry.id]]), `No photo metadata for culture ${entry.id}`);
}

for (const key of Object.keys(photos)) {
  for (const width of [800, 1600, 1920]) {
    const file = join(process.cwd(), "public", "images", `${key}-${width}.jpg`);
    assert(existsSync(file), `Missing image file: public/images/${key}-${width}.jpg`);
  }
}

function compareKeys(a: unknown, b: unknown, path: string) {
  if (Array.isArray(a) && Array.isArray(b)) {
    assert(a.length === b.length, `Array length mismatch at ${path}`);
    const max = Math.min(a.length, b.length);
    for (let i = 0; i < max; i += 1) compareKeys(a[i], b[i], `${path}[${i}]`);
    return;
  }
  if (typeof a === "object" && a !== null && typeof b === "object" && b !== null) {
    const aKeys = Object.keys(a as Record<string, unknown>).sort();
    const bKeys = Object.keys(b as Record<string, unknown>).sort();
    assert(
      JSON.stringify(aKeys) === JSON.stringify(bKeys),
      `Translation key mismatch at ${path}: ${aKeys.join(",")} vs ${bKeys.join(",")}`
    );
    for (const key of aKeys) {
      if ((b as Record<string, unknown>)[key] !== undefined) {
        compareKeys(
          (a as Record<string, unknown>)[key],
          (b as Record<string, unknown>)[key],
          `${path}.${key}`
        );
      }
    }
    return;
  }
}

compareKeys(dictionaries.fr, dictionaries.en, "dictionaries");

if (errors.length > 0) {
  console.error(`Validation échouée (${errors.length}) :`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

console.log(
  `Validation OK : ${destinations.length} destinations, ${regions.length} régions, ${categories.length} catégories, ${experiences.length} expériences, ${culture.length} entrées culture, ${Object.keys(photos).length} photos, traductions FR/EN alignées.`
);
